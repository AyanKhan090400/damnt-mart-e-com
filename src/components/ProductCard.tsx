"use client";

import React from "react";
import { Product, formatUsd } from "../lib/products";

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const stars = Array.from({ length: 5 }).map((_, i) => {
    const isFull = i < full;
    const isHalf = i === full && half;
    return { isFull, isHalf };
  });

  return (
    <div className="flex items-center gap-1 text-sm" aria-label={`Rating ${rating} out of 5`}>
      {stars.map((s, idx) => (
        <span key={idx} className={s.isFull ? "text-zinc-900" : s.isHalf ? "text-zinc-600" : "text-zinc-300"}>
          ★
        </span>
      ))}
      <span className="sr-only">{rating} out of 5</span>
    </div>
  );
}

export function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (productId: string) => void;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-black/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div
        className={`pointer-events-none absolute inset-0 opacity-60 bg-gradient-to-br ${product.accent} to-transparent`}
      />

      <div className="relative flex h-full flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-zinc-900 ">
              {product.tag ? (
                <span className="mr-2 rounded-full bg-zinc-900 px-2 py-0.5 text-xs font-semibold text-white">
                  {product.tag}
                </span>
              ) : null}
            </div>
            <h3 className="mt-2 truncate text-base font-semibold text-zinc-900">{product.name}</h3>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-zinc-900">{formatUsd(product.price)}</div>
            <div className="text-xs text-zinc-600">Free returns</div>
          </div>
        </div>

        <p className="relative text-sm leading-6 text-zinc-700">{product.description}</p>

        <Stars rating={product.rating} />

        <div className="mt-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAdd(product.id)}
            className="flex-1 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900/20"
          >
            Add to cart
          </button>
          <button
            type="button"
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            onClick={() => onAdd(product.id)}
            aria-label={`Quick add ${product.name}`}
            title="Quick add"
          >
            +1
          </button>
        </div>
      </div>
    </div>
  );
}

