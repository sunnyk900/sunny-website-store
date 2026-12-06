"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);

  async function register(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    setOk(false);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    if (error) {
      setMsg(error.message);
    } else if (data.session) {
      setOk(true);
      setMsg("Account ban gaya ✅ Ab aap login ho gaye ho.");
      setTimeout(() => {
        window.location.href = "/orders";
      }, 1200);
    } else {
      setOk(true);
      setMsg("Account ban gaya ✅ Ab Login karo (agar email verify mange to inbox check karo).");
    }
    setBusy(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-5 py-10">
      <div className="gold-glow w-full max-w-md rounded-3xl border border-yellow-700/50 bg-zinc-950 p-8">
        <h1 className="gold-text text-center text-4xl font-bold">SUNNY</h1>
        <p className="mb-8 mt-2 text-center tracking-widest text-yellow-300">
          CREATE ACCOUNT
        </p>

        <form onSubmit={register} className="space-y-5">
          <div>
            <label className="mb-2 block text-yellow-200">Full Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-yellow-800 bg-black p-4 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-yellow-200">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="w-full rounded-xl border border-yellow-800 bg-black p-4 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-yellow-200">Password</label>
            <input
              type="password"
              minLength={8}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create password (8 characters minimum)"
              className="w-full rounded-xl border border-yellow-800 bg-black p-4 text-white"
            />
          </div>

          <button
            disabled={busy}
            className="w-full rounded-xl bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-600 p-4 font-bold text-black disabled:opacity-50"
          >
            {busy ? "Please wait..." : "CREATE ACCOUNT"}
          </button>
        </form>

        {msg && (
          <p
            className={`mt-4 text-center ${
              ok ? "text-green-400" : "text-red-400"
            }`}
          >
            {msg}
          </p>
        )}

        <p className="mt-6 text-center text-gray-400">Already registered?</p>

        <Link href="/login" className="mt-2 block text-center text-yellow-400">
          Login Here
        </Link>

        <Link href="/" className="mt-5 block text-center text-gray-500">
          ← Back to Store
        </Link>
      </div>
    </main>
  );
}
