"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Order = {
  id: number;
  product_slug: string;
  amount: number;
  status: string;
  utr: string | null;
  created_at: string;
};

export default function OrdersPage() {
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        setLoading(false);
        return;
      }
      setLoggedIn(true);
      try {
        const [o, p] = await Promise.all([
          fetch("/api/my-orders", {
            headers: { Authorization: `Bearer ${data.session.access_token}` },
          }).then((r) => r.json()),
          fetch("/api/products").then((r) => r.json()),
        ]);
        if (o.error) throw new Error(o.error);
        setOrders(o.orders || []);
        setEmail(o.email || "");
        const m: Record<string, string> = {};
        (p.products || []).forEach((x: { slug: string; name: string }) => {
          m[x.slug] = x.name;
        });
        setNames(m);
      } catch (e) {
        setErr(e instanceof Error ? e.message : "Error");
      }
      setLoading(false);
    })();
  }, []);

  async function download(id: number) {
    setErr("");
    const { data } = await supabase.auth.getSession();
    const res = await fetch(`/api/delivery?order=${id}`, {
      headers: { Authorization: `Bearer ${data.session?.access_token ?? ""}` },
    });
    const j = await res.json();
    if (j.url) window.location.href = j.url;
    else setErr(j.error || "Download error");
  }

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  const statusText: Record<string, string> = {
    pending: "Payment check ho raha hai",
    approved: "Payment approve, ZIP jaldi milegi",
    delivered: "Deliver ho gaya",
    rejected: "Payment reject hua",
  };

  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm text-[#d4af37] hover:text-white">
            ← Back to Store
          </Link>
          {loggedIn && (
            <button onClick={logout} className="text-sm text-red-400">
              Logout
            </button>
          )}
        </div>

        <h1 className="gold-text mt-8 text-4xl font-bold">My Orders</h1>
        <p className="mt-3 text-gray-400">
          {email || "Track your website purchases and order details."}
        </p>

        {loading && <p className="mt-10 text-gray-400">Loading...</p>}

        {!loading && !loggedIn && (
          <div className="gold-glow mt-10 rounded-2xl border border-[#d4af37]/40 bg-[#111] p-8 text-center">
            <p className="text-gray-300">Orders dekhne ke liye login karo.</p>
            <Link
              href="/login"
              className="mt-6 inline-block rounded-full bg-gradient-to-r from-[#a77b19] via-[#ffe9a3] to-[#a77b19] px-8 py-3 font-bold text-black"
            >
              Login
            </Link>
          </div>
        )}

        {err && <p className="mt-6 text-red-400">{err}</p>}

        {!loading && loggedIn && orders.length === 0 && !err && (
          <div className="gold-glow mt-10 rounded-2xl border border-[#d4af37]/40 bg-[#111] p-8 text-center">
            <div className="text-5xl">📦</div>
            <h2 className="mt-5 text-2xl font-semibold">No Orders Yet</h2>
            <p className="mt-3 text-gray-400">
              Your purchased websites will appear here after you order.
            </p>
            <Link
              href="/"
              className="mt-7 inline-block rounded-full bg-gradient-to-r from-[#a77b19] via-[#ffe9a3] to-[#a77b19] px-8 py-3 font-bold text-black"
            >
              Explore Websites
            </Link>
          </div>
        )}

        <div className="mt-8 space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="rounded-2xl border border-[#d4af37]/30 bg-[#111] p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-yellow-200">
                  #{o.id} · {names[o.product_slug] || o.product_slug}
                </h3>
                <span className="text-sm text-yellow-400">
                  ₹{Number(o.amount).toLocaleString()}
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-300">
                {statusText[o.status] || o.status}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                UTR: {o.utr || "-"} · {new Date(o.created_at).toLocaleString()}
              </p>
              {o.status === "delivered" && (
                <button
                  onClick={() => download(o.id)}
                  className="mt-4 inline-block rounded-xl bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-600 px-5 py-2 font-bold text-black"
                >
                  Download ZIP
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
