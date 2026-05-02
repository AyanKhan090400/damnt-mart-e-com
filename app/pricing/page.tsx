"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAuth } from "../../src/context/AuthContext";
import { formatUsd } from "../../src/lib/products";

type Plan = {
  id: string;
  title: string;
  price: number;
  tagline: string;
  bullets: string[];
  accent: string;
  cta: string;
};

const plans: Plan[] = [
  {
    id: "starter",
    title: "Starter",
    price: 0,
    tagline: "Browse & cart demo",
    bullets: ["Product browsing", "Cart drawer", "Responsive UI"],
    accent: "from-zinc-900",
    cta: "Start free",
  },
  {
    id: "member",
    title: "Member",
    price: 9,
    tagline: "Personalized experience",
    bullets: ["Secure login/signup", "Personalized greeting", "Encrypted email in localStorage"],
    accent: "from-indigo-500",
    cta: "Go Member",
  },
  {
    id: "pro",
    title: "Pro",
    price: 19,
    tagline: "Built for returning customers",
    bullets: ["Everything in Member", "Priority support (demo)", "Faster checkout flow (demo)"],
    accent: "from-emerald-500",
    cta: "Become Pro",
  },
];

function usernameFromEmail(email: string | null) {
  if (!email) return null;
  return email.split("@")[0] || email;
}

export default function PricingPage() {
  const router = useRouter();
  const { user, loading, displayEmail, firebaseReady, firebaseError } = useAuth();

  const greeting = useMemo(() => usernameFromEmail(displayEmail), [displayEmail]);

  function goCta() {
    if (!user) {
      router.push("/login?next=/pricing");
      return;
    }
    router.push("/account");
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Pricing</h1>
        <p className="max-w-2xl text-sm leading-6 text-white">
          Pick a tier that matches how you want to explore the demo—from free browsing to a
          richer signed-in experience.
        </p>
      </div>

      {!firebaseReady && firebaseError ? (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {firebaseError}
        </div>
      ) : null}

      {loading ? null : user && greeting ? (
        <div className="mt-6 rounded-2xl border border-black/10 bg-white p-5 text-sm text-zinc-700">
          Welcome back, {greeting}. Choose a plan to continue.
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.id}
            className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6"
          >
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.accent} to-transparent opacity-10`}
            />
            <div className="relative flex h-full flex-col gap-4">
              <div>
                <div className="text-sm font-semibold text-zinc-900">{p.title}</div>
                <div className="mt-1 text-4xl font-semibold text-zinc-900">
                  {p.price === 0 ? "$0" : formatUsd(p.price)}
                  <span className="ml-2 text-sm font-medium text-zinc-600">/mo</span>
                </div>
                <div className="mt-2 text-sm text-zinc-600">{p.tagline}</div>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-zinc-700">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span aria-hidden className="mt-0.5 inline-block text-zinc-900">
                      ✓
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <button
                  onClick={goCta}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm font-medium text-white ${
                    p.id === "starter"
                      ? "bg-zinc-900 hover:bg-zinc-800"
                      : p.id === "member"
                      ? "bg-indigo-600 hover:bg-indigo-500"
                      : "bg-emerald-600 hover:bg-emerald-500"
                  }`}
                >
                  {p.cta}
                </button>
                <div className="mt-2 text-xs text-zinc-600">
                  {user ? "You’re signed in." : "Login to activate personalization."}{" "}
                  {p.id === "starter" ? (
                    <span className="font-medium">
                      <Link href="/contact" className="underline underline-offset-2">
                        Ask us.
                      </Link>
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="text-lg font-semibold text-zinc-900">Compare at a glance</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Every plan includes the same responsive storefront; paid tiers highlight features
            you would wire to billing in a production app.
          </p>
          <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
            <div className="rounded-2xl border border-black/10 bg-zinc-50 p-4">
              <dt className="font-semibold text-zinc-900">Starter</dt>
              <dd className="mt-2 text-zinc-600">Browse catalog, use cart drawer, no login required.</dd>
            </div>
            <div className="rounded-2xl border border-black/10 bg-zinc-50 p-4">
              <dt className="font-semibold text-indigo-700">Member</dt>
              <dd className="mt-2 text-zinc-600">Firebase auth + personalized greetings and email handling.</dd>
            </div>
            <div className="rounded-2xl border border-black/10 bg-zinc-50 p-4">
              <dt className="font-semibold text-emerald-700">Pro</dt>
              <dd className="mt-2 text-zinc-600">Everything in Member, framed as priority support and faster flows.</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="text-lg font-semibold text-zinc-900">Common questions</h2>
          <ul className="mt-5 flex flex-col gap-5">
            {[
              {
                q: "Is this real billing?",
                a: "No. Prices are illustrative. There is no charge—this is a frontend and auth demo.",
              },
              {
                q: "Why sign in?",
                a: "So you can see encrypted localStorage personalization and account UI patterns.",
              },
              {
                q: "Can I use the cart without an account?",
                a: "Yes. The cart works anonymously; signing in adds greetings and account tools.",
              },
            ].map((item) => (
              <li key={item.q} className="border-b border-black/5 pb-5 last:border-0 last:pb-0">
                <div className="text-sm font-semibold text-zinc-900">{item.q}</div>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{item.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

