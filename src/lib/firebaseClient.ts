"use client";

import { initializeApp, getApps } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";

function createFirebaseConfig() {
  // Must use literal `process.env.NEXT_PUBLIC_*` — dynamic `process.env[name]` is NOT
  // inlined into the client bundle, so values would always be undefined in the browser.
  // See: https://nextjs.org/docs/app/guides/environment-variables
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  };

  const requiredKeys = [
    "apiKey",
    "authDomain",
    "projectId",
    "storageBucket",
    "messagingSenderId",
    "appId",
  ] as const;

  const missing = requiredKeys.filter((k) => {
    const v = (config as Record<string, string | undefined>)[k];
    return v === undefined || v === "";
  });

  if (missing.length > 0) return { ok: false as const, missing };
  const { measurementId, ...rest } = config;
  return {
    ok: true as const,
    config: {
      ...rest,
      ...(measurementId ? { measurementId } : {}),
    },
  };
}

const firebaseInit = createFirebaseConfig();

let auth: Auth | null = null;

if (firebaseInit.ok) {
  const app =
    getApps().length > 0 ? getApps()[0] : initializeApp(firebaseInit.config);
  auth = getAuth(app);
}

export const firebase = {
  ready: firebaseInit.ok,
  missingEnv: firebaseInit.ok ? [] : firebaseInit.missing,
  auth,
};

