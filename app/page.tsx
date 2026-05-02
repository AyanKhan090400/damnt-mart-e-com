"use client";

import React, { useMemo } from "react";
import Link from "next/link";

import { useAuth } from "../src/context/AuthContext";
import { useCart } from "../src/context/CartContext";
import { products, formatUsd } from "../src/lib/products";
import { ProductCard } from "../src/components/ProductCard";

function usernameFromEmail(email: string | null) {
  if (!email) return null;
  return email.split("@")[0] || email;
}

export default function Home() {
  const { user, loading, displayEmail } = useAuth();
  const cart = useCart();

  const greeting = useMemo(() => usernameFromEmail(displayEmail), [displayEmail]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <section className="relative overflow-hidden rounded-3xl border border-black/10 bg-white px-5 py-10 md:px-10 md:py-14">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-900/95 to-transparent opacity-10" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-black rounded-full border border-black/10 bg-white/80 px-4 py-2 text-sm font-medium">
              <span aria-hidden>⚡</span>
              <span>Fast checkout vibe (demo)</span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-zinc-900 md:text-5xl">
              Shop “damm” products, built like a pro.
            </h1>
            <p className="mt-3 text-base leading-7 text-zinc-700">
              Secure Firebase login/signup. Your email is stored locally (encrypted) just for personalization.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/pricing"
                className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
              >
                See pricing
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Contact us
              </Link>
              {loading ? null : user && greeting ? (
                <div className="rounded-full bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700">
                  Welcome back, {greeting}
                </div>
              ) : !user ? (
                <div className="rounded-full bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700">
                  Sign in to personalize
                </div>
              ) : null}
            </div>
          </div>

          <div className="w-full md:max-w-[320px]">
            <div className="rounded-2xl border border-black/10 bg-zinc-50 p-4">
              <div className="text-sm font-semibold text-zinc-900">Today’s picks</div>
              <div className="mt-2 flex flex-col gap-3">
                {products.slice(0, 3).map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-zinc-900">{p.name}</div>
                      <div className="text-xs text-zinc-600">{formatUsd(p.price)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => cart.add(p.id, 1)}
                      className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5 hover:bg-zinc-100"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-xs text-zinc-600">
                Cart items: <span className="font-semibold text-zinc-900">{cart.count}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-white">Featured products</h2>
            <p className="mt-1 text-sm text-white">
              Clean design. Real prices. No backend checkout.
            </p>
          </div>
          <div className="hidden sm:block text-sm text-white">
            Tip: Add to cart, then open the cart drawer.
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={(id) => cart.add(id, 1)} />
          ))}
        </div>
      </section>

      <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: "Secure auth",
            desc: "Firebase handles email/password login and signup.",
          },
          {
            title: "Responsive & fast",
            desc: "Tailwind-first UI with lightweight components.",
          },
          {
            title: "Personalized",
            desc: "Encrypted email in localStorage powers greetings.",
          },
        ].map((c) => (
          <div key={c.title} className="rounded-2xl border border-black/10 bg-white p-5">
            <div className="text-sm font-semibold text-zinc-900">{c.title}</div>
            <div className="mt-2 text-sm leading-6 text-zinc-600">{c.desc}</div>
          </div>
        ))}
      </section>

      <section className="relative mt-12 overflow-hidden rounded-3xl border border-black/10 bg-white px-6 py-10 md:px-10">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.07] via-transparent to-zinc-900/[0.05]"
          aria-hidden
        />
        <div className="relative flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">Ready to try member features?</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-600">
              Compare plans, then sign in to see personalized copy across pricing and the home
              experience.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Link
              href="/pricing"
              className="rounded-full bg-zinc-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-zinc-800"
            >
              View pricing
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-center text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Create account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

