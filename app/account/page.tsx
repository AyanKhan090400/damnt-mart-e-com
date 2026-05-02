"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../../src/context/AuthContext";
import { useCart } from "../../src/context/CartContext";
import { formatUsd, products } from "../../src/lib/products";

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, displayEmail, firebaseError, firebaseReady, signOutUser } = useAuth();
  const cart = useCart();
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace("/login?next=/account");
  }, [loading, user, router]);

  const cartTotal = useMemo(() => {
    return cart.items.reduce((sum, it) => {
      const p = products.find((x) => x.id === it.id);
      if (!p) return sum;
      return sum + p.price * it.qty;
    }, 0);
  }, [cart.items]);

  async function onLogout() {
    setSigningOut(true);
    try {
      await signOutUser();
    } finally {
      setSigningOut(false);
      router.replace("/");
    }
  }

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="text-sm text-zinc-600">Loading your account…</div>
      </div>
    );
  }

  if (!firebaseReady && firebaseError) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          {firebaseError}
        </div>
      </div>
    );
  }

  if (!user) return null;

  const emailUser = displayEmail ?? user.email ?? null;
  const name = emailUser ? emailUser.split("@")[0] : "friend";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-black">Account</h1>
        <p className="max-w-2xl text-sm leading-6 text-black">
          Welcome, {name}. This page summarizes your session, cart, and how data is handled in the
          demo.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-black/10 bg-white p-6 lg:col-span-2">
          <div className="text-sm font-semibold text-zinc-900">Profile</div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-black/10 bg-zinc-50 p-4">
              <div className="text-xs font-medium text-zinc-600">User ID</div>
              <div className="mt-1 text-sm font-semibold text-zinc-900">{user.uid}</div>
            </div>
            <div className="rounded-xl border border-black/10 bg-zinc-50 p-4">
              <div className="text-xs font-medium text-zinc-600">Email (encrypted locally)</div>
              <div className="mt-1 text-sm font-semibold text-zinc-900">{emailUser ?? "—"}</div>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-black/10 bg-white p-4">
            <div className="text-sm font-semibold text-zinc-900">Cart snapshot</div>
            <div className="mt-2 flex flex-col gap-1 text-sm text-zinc-700">
              <div>
                Items: <span className="font-semibold text-zinc-900">{cart.count}</span>
              </div>
              <div>
                Estimated total: <span className="font-semibold text-zinc-900">{formatUsd(cartTotal)}</span>
              </div>
            </div>
            <div className="mt-4">
              <button
                className="rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
                onClick={() => router.push("/pricing")}
              >
                Continue shopping
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-6">
          <div className="text-sm font-semibold text-zinc-900">Tips</div>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-zinc-600">
            <li className="flex gap-2">
              <span className="text-zinc-900" aria-hidden>
                ✓
              </span>
              <span>Open the header cart to adjust quantities or clear lines.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-zinc-900" aria-hidden>
                ✓
              </span>
              <span>Checkout in this demo sends you to pricing—there is no payment capture.</span>
            </li>
          </ul>

          <div className="mt-6 text-sm font-semibold text-zinc-900">Security</div>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Authentication is handled by Firebase Auth. The email is stored in `localStorage` in
            encrypted form only for personalization.
          </p>

          <div className="mt-5 flex flex-col gap-2">
            <button
              onClick={onLogout}
              disabled={signingOut}
              className="rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50 disabled:opacity-60"
            >
              {signingOut ? "Signing out…" : "Logout"}
            </button>
            <button
              onClick={() => router.push("/contact")}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Contact support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

