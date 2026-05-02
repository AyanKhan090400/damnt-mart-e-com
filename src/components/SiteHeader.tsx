"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatUsd, products } from "../lib/products";

function usernameFromEmail(email: string | null) {
  if (!email) return null;
  return email.split("@")[0] || email;
}

export function SiteHeader() {
  const router = useRouter();

  const { user, loading, firebaseReady, firebaseError, displayEmail, signOutUser } = useAuth();
  const cart = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const greeting = useMemo(() => usernameFromEmail(displayEmail), [displayEmail]);

  const cartLines = useMemo(() => {
    return cart.items
      .map((it) => {
        const p = products.find((x) => x.id === it.id);
        if (!p) return null;
        return { product: p, qty: it.qty, lineTotal: p.price * it.qty };
      })
      .filter(Boolean) as Array<{ product: (typeof products)[number]; qty: number; lineTotal: number }>;
  }, [cart.items]);

  const cartTotal = cartLines.reduce((sum, l) => sum + l.lineTotal, 0);

  async function onLogout() {
    await signOutUser();
    router.replace("/");
    setCartOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-zinc-900 hover:text-zinc-700"
          >
            DamndMart
          </Link>
          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
            <Link href="/" className="text-sm font-medium text-zinc-700 hover:text-zinc-900">
              Home
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-zinc-700 hover:text-zinc-900">
              Pricing
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
            >
              Contact Us
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            aria-label="Open cart"
          >
            <span aria-hidden>🛒</span>
            <span className="hidden sm:inline">Cart</span>
            <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-xs text-white">
              {cart.count}
            </span>
          </button>

          <div className="hidden md:flex items-center gap-2">
            {firebaseError && !firebaseReady ? (
              <span className="max-w-[260px] truncate text-xs text-red-600">{firebaseError}</span>
            ) : null}

            {loading ? null : user ? (
              <>
                <Link
                  href="/account"
                  className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Account
                </Link>
                <button
                  onClick={onLogout}
                  className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="inline-flex md:hidden items-center justify-center rounded-full border border-black/10 bg-white px-3 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            Menu
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id="mobile-nav" className="border-t border-black/5 bg-white md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <div className="flex flex-col gap-3">
              <Link href="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-zinc-800">
                Home
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-zinc-800"
              >
                Pricing
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-zinc-800"
              >
                Contact Us
              </Link>
              {loading ? null : greeting ? (
                <div className="text-sm text-zinc-600">Welcome, {greeting}</div>
              ) : null}
              {firebaseError && !firebaseReady ? (
                <div className="text-xs text-red-600">{firebaseError}</div>
              ) : null}

              {loading ? null : user ? (
                <>
                  <Link
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full bg-zinc-900 px-4 py-2 text-center text-sm font-medium text-white"
                  >
                    Account
                  </Link>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      void onLogout();
                    }}
                    className="rounded-full border border-black/10 bg-white px-4 py-2 text-center text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full border border-black/10 bg-white px-4 py-2 text-center text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full bg-zinc-900 px-4 py-2 text-center text-sm font-medium text-white"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {cartOpen ? (
        <div className="fixed inset-0 z-[60]">
          <button
            aria-label="Close cart"
            className="absolute inset-0 bg-black/30"
            onClick={() => setCartOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full  rounded-full border-black/10 m-2  max-w-md bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
              <div>
                <div className="text-base font-semibold text-zinc-900">Your cart</div>
                <div className="text-sm text-zinc-600">{cart.count} item(s)</div>
              </div>
              <button
                className="rounded-full border border-black/10 bg-white px-3 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                onClick={() => setCartOpen(false)}
              >
                Close
              </button>
            </div>

            <div className="h-[calc(100%-132px)] p-5 px-4 py-3">
              {cartLines.length === 0 ? (
                <div className="rounded-xl border border-black/10 bg-zinc-50 p-4 text-sm text-zinc-600">
                  Your cart is empty. Add a few damn products.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {cartLines.map((l) => (
                    <div
                      key={l.product.id}
                      className="rounded-xl border border-black/10 bg-white p-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-zinc-900">
                            {l.product.name}
                          </div>
                          <div className="mt-1 text-xs text-zinc-600">
                            {formatUsd(l.product.price)} each
                          </div>
                        </div>
                        <button
                          className="text-xs font-medium text-red-600 hover:text-red-700"
                          onClick={() => cart.remove(l.product.id)}
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            className="h-8 w-8 rounded-full border border-black/10 bg-white text-base hover:bg-zinc-50"
                            onClick={() => cart.setQty(l.product.id, l.qty - 1)}
                            aria-label={`Decrease quantity of ${l.product.name}`}
                          >
                            -
                          </button>
                          <div className="w-8 text-center text-sm font-semibold text-zinc-900">
                            {l.qty}
                          </div>
                          <button
                            className="h-8 w-8 rounded-full border border-black/10 bg-white text-base hover:bg-zinc-50"
                            onClick={() => cart.setQty(l.product.id, l.qty + 1)}
                            aria-label={`Increase quantity of ${l.product.name}`}
                          >
                            +
                          </button>
                        </div>
                        <div className="text-sm font-semibold text-zinc-900">
                          {formatUsd(l.lineTotal)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-black/5  m-30">
              <div className="flex items-center justify-between gap-2 text-sm">
                <div className="text-zinc-600">Total</div>
                <div className="font-semibold text-zinc-900">{formatUsd(cartTotal)}</div>
              </div>
              <div className="m-3 grid grid-cols-2 gap-2">
                <button
                  className="rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                  onClick={() => {
                    cart.clear();
                    setCartOpen(false);
                  }}
                  disabled={cartLines.length === 0}
                >
                  Clear
                </button>
                <button
                  className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                  onClick={() => {
                    // No backend checkout in this demo.
                    setCartOpen(false);
                    router.push("/pricing");
                  }}
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

