"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

import { useAuth } from "../../src/context/AuthContext";

export default function ContactPage() {
  const { displayEmail, firebaseError, firebaseReady, loading } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && displayEmail) setEmail(displayEmail);
  }, [displayEmail, loading]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) return setError("Please enter your name.");
    if (!email.trim() || !email.includes("@")) return setError("Please enter a valid email.");
    if (!message.trim() || message.trim().length < 10)
      return setError("Message should be at least 10 characters.");

    setStatus("sending");
    // Demo behavior: no backend. In a real app you'd call an API route.
    await new Promise((r) => setTimeout(r, 800));
    setStatus("sent");
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Contact us</h1>
        <p className="max-w-2xl text-sm leading-6 text-white">
          Questions about the demo, pricing, or how auth and the cart work? Send a message—this
          form simulates a send and shows inline confirmation (no server).
        </p>
      </div>

      {!firebaseReady && firebaseError ? (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {firebaseError}
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-black/10 bg-white p-6 lg:col-span-3">
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium text-zinc-900">Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl border border-black/10 text-black bg-white px-3 py-2 text-sm outline-none ring-zinc-900/10 focus:ring-2"
                  placeholder="Jane Doe"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium text-zinc-900">Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border border-black/10 text-black bg-white px-3 py-2 text-sm outline-none ring-zinc-900/10 focus:ring-2"
                  placeholder="you@example.com"
                  type="email"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-sm font-medium text-zinc-900">Message</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[120px] rounded-xl border text-black border-black/10 bg-white px-3 py-2 text-sm outline-none ring-zinc-900/10 focus:ring-2"
                placeholder="Tell us what you need…"
              />
            </label>

            {error ? <div className="text-sm text-red-600">{error}</div> : null}
            {status === "sent" ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                Message sent. We’ll get back to you soon.
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <div className="text-xs text-zinc-600">
                {displayEmail ? `We’ll reply to ${displayEmail}.` : "Sign in to auto-fill your email."}
              </div>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold text-zinc-900">What to expect</div>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              In a production app, this would create a ticket or post to your CRM. Here, we only
              validate input and show success so you can test the UX.
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-zinc-700">
              <li className="flex gap-2">
                <span className="text-zinc-900" aria-hidden>
                  •
                </span>
                <span>Typical demo “response”: instant on-screen confirmation.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-zinc-900" aria-hidden>
                  •
                </span>
                <span>Sign in first if you want your email filled in automatically.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold text-zinc-900">More ways to explore</div>
            <p className="mt-2 text-sm text-zinc-600">
              Prefer clicking through? Use the storefront, plans, or your account area.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="/"
                className="rounded-xl border border-black/10 bg-white px-4 py-2.5 text-center text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Browse products
              </Link>
              <Link
                href="/pricing"
                className="rounded-xl bg-zinc-900 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-zinc-800"
              >
                View pricing
              </Link>
              <Link
                href="/login"
                className="rounded-xl border border-black/10 bg-white px-4 py-2.5 text-center text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

