
"use client";

import Link from "next/link";
import { useState } from "react";

export default function WishlistPage() {
  const [saved, setSaved] = useState<string[]>([]);

  const websites = [
    "Business Website",
    "Restaurant Website",
    "E-commerce Website",
  ];

  function toggleWishlist(item: string) {
    setSaved((current) =>
      current.includes(item)
        ? current.filter((name) => name !== item)
        : [...current, item]
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          My Wishlist
        </h1>

        <p className="mt-3 text-gray-400">
          Save your favourite website categories.
        </p>

        <div className="mt-10 space-y-4">
          {websites.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#d4af37]/30 bg-[#111] p-5"
            >
              <span className="font-semibold">{item}</span>

              <button
                onClick={() => toggleWishlist(item)}
                className="rounded-full border border-[#d4af37] px-5 py-2 text-sm text-[#ffe9a3]"
              >
                {saved.includes(item) ? "♥ Saved" : "♡ Save"}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-gray-400">
          Saved items: {saved.length}
        </p>

        <p className="mt-4 text-xs text-gray-500">
          Demo only. Wishlist will be connected to customer
          accounts and database later.
        </p>
      </div>
    </main>
  );
}
