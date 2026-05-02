"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAuth } from "../../src/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { signIn, firebaseError, firebaseReady } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
      const next =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("next") ?? "/"
          : "/";
      router.replace(next);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Sign in failed. Please try again.";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="max-w-lg">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Login</h1>
        <p className="mt-2 text-sm leading-6 text-white">
          Secure sign-in powered by Firebase Authentication.
        </p>

        {!firebaseReady && firebaseError ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {firebaseError}
          </div>
        ) : null}

        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4 rounded-2xl  border border-black/10 bg-white p-6">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-zinc-900">Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-black/10 text-black bg-white px-3 py-2 text-sm outline-none ring-zinc-900/10 focus:ring-2"
              placeholder="you@example.com"
              type="email"
              autoComplete="email"
              required
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-zinc-900">Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-xl border border-black/10 bg-white text-black px-3 py-2 text-sm outline-none ring-zinc-900/10 focus:ring-2"
              placeholder="••••••••"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>

          {error ? <div className="text-sm text-red-600">{error}</div> : null}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>

          <div className="text-sm text-zinc-600">
            New here?{" "}
            <Link href="/signup" className="font-medium text-zinc-900 underline underline-offset-2">
              Create an account
            </Link>
            .
          </div>
        </form>
      </div>
    </div>
  );
}

