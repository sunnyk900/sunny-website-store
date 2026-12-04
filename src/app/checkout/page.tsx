
"use client";

import Link from "next/link";
import { useState } from "react";

export default function CheckoutPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Checkout design ready. Payment and order confirmation will be connected next.");
  }

  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Secure Checkout
        </h1>
        <p className="mt-3 text-gray-400">
          Enter your details to continue.
        </p>

        <form
          onSubmit={handleSubmit}
          className="gold-glow mt-8 space-y-5 rounded-2xl border border-[#d4af37]/40 bg-[#111] p-6"
        >
          <div>
            <label className="mb-2 block">Full Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-lg border border-[#555] bg-black p-3 text-white outline-none focus:border-[#d4af37]"
            />
          </div>

          <div>
            <label className="mb-2 block">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-[#555] bg-black p-3 text-white outline-none focus:border-[#d4af37]"
            />
          </div>

          <div>
            <label className="mb-2 block">Mobile Number</label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your mobile number"
              className="w-full rounded-lg border border-[#555] bg-black p-3 text-white outline-none focus:border-[#d4af37]"
            />
          </div>

          <div className="rounded-lg border border-[#d4af37]/30 bg-black p-4">
            <p className="font-semibold text-[#d4af37]">
              Payment
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Payment options will appear here after secure payment setup.
            </p>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-[#a77b19] via-[#ffe9a3] to-[#a77b19] p-3 font-bold text-black"
          >
            Continue to Payment
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-gray-500">
          Demo checkout only. No payment is collected yet.
        </p>
      </div>
    </main>
  );
}
