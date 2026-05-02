"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

import { firebase } from "../lib/firebaseClient";
import {
  clearEncryptedEmailFromLocalStorage,
  decryptEmailForUser,
  readEncryptedEmailFromLocalStorage,
  writeEncryptedEmailToLocalStorage,
} from "../lib/emailStorage";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  firebaseReady: boolean;
  firebaseError: string | null;
  displayEmail: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);
  const [displayEmail, setDisplayEmail] = useState<string | null>(null);

  useEffect(() => {
    let unsub: (() => void) | null = null;

    async function init() {
      if (!firebase.ready || !firebase.auth) {
        setFirebaseError(
          firebase.missingEnv.length > 0
            ? `Missing Firebase env vars: ${firebase.missingEnv.join(", ")}`
            : "Firebase is not configured."
        );
        setLoading(false);
        return;
      }

      try {
        await setPersistence(firebase.auth, browserLocalPersistence);
      } catch {
        // If persistence fails, we still attempt to authenticate normally.
      }

      unsub = onAuthStateChanged(firebase.auth, async (u) => {
        setUser(u);
        if (!u) {
          setDisplayEmail(null);
          clearEncryptedEmailFromLocalStorage();
          setLoading(false);
          return;
        }

        const email = u.email ?? null;
        const stored = readEncryptedEmailFromLocalStorage();
        if (stored) {
          const decrypted = await decryptEmailForUser(stored, u.uid);
          setDisplayEmail(decrypted ?? email);
          if (!decrypted && email) {
            await writeEncryptedEmailToLocalStorage(email, u.uid);
          }
        } else if (email) {
          await writeEncryptedEmailToLocalStorage(email, u.uid);
          setDisplayEmail(email);
        } else {
          setDisplayEmail(null);
        }

        setLoading(false);
      });
    }

    init().catch((e) => {
      setFirebaseError(e instanceof Error ? e.message : "Failed to initialize Firebase.");
      setLoading(false);
    });

    return () => {
      unsub?.();
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      firebaseReady: firebase.ready,
      firebaseError,
      displayEmail,
      signIn: async (email: string, password: string) => {
        if (!firebase.auth) throw new Error("Firebase is not configured.");
        await signInWithEmailAndPassword(firebase.auth, email, password);
      },
      signUp: async (email: string, password: string) => {
        if (!firebase.auth) throw new Error("Firebase is not configured.");
        await createUserWithEmailAndPassword(firebase.auth, email, password);
      },
      signOutUser: async () => {
        if (!firebase.auth) return;
        await signOut(firebase.auth);
      },
    }),
    [user, loading, firebaseError, displayEmail]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>.");
  return ctx;
}

