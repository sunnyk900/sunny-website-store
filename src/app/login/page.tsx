
"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-5">
      <div className="gold-glow w-full max-w-md rounded-3xl border border-yellow-700/50 bg-zinc-950 p-8">
        <h1 className="gold-text text-center text-4xl font-bold">
          SUNNY
        </h1>

        <p className="mb-8 mt-2 text-center tracking-widest text-yellow-300">
          CUSTOMER LOGIN
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Secure login will be connected with Supabase next.");
          }}
          className="space-y-5"
        >
          <div>
            <label className="mb-2 block text-yellow-200">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-yellow-800 bg-black p-4 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-yellow-200">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-yellow-800 bg-black p-4 text-white outline-none"
            />
          </div>

          <button className="w-full rounded-xl bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-600 p-4 font-bold text-black">
            LOGIN
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400">
          New customer? Registration coming next.
        </p>

        <Link href="/" className="mt-6 block text-center text-yellow-400">
          ← Back to Store
        </Link>
      </div>
    </main>
  );
}
