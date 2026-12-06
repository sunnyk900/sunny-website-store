"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Product = {
  id: number;
  slug: string;
  name: string;
  category: string | null;
  demo_url: string;
  price: number;
  original_price: number;
  description: string | null;
  is_active: boolean;
};

type Order = {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  product_slug: string;
  amount: number;
  status: string;
  utr: string | null;
  admin_note: string | null;
  delivery_path: string | null;
  created_at: string;
};

type Form = {
  id?: number;
  name: string;
  slug: string;
  category: string;
  demo_url: string;
  price: string;
  original_price: string;
  description: string;
  is_active: boolean;
};

const emptyForm: Form = {
  name: "",
  slug: "",
  category: "",
  demo_url: "",
  price: "",
  original_price: "",
  description: "",
  is_active: true,
};

function errMsg(e: unknown) {
  return e instanceof Error ? e.message : "Something went wrong";
}

async function api(action: string, payload: Record<string, unknown> = {}) {
  const { data } = await supabase.auth.getSession();
  const res = await fetch("/api/admin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.session?.access_token ?? ""}`,
    },
    body: JSON.stringify({ action, ...payload }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Error");
  return json;
}

const inputCls =
  "w-full rounded-xl border border-yellow-800 bg-black p-3 text-white outline-none";
const btnGold =
  "rounded-xl bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-600 px-4 py-2 font-bold text-black disabled:opacity-50";
const btnLine =
  "rounded-xl border border-yellow-700 px-4 py-2 text-yellow-200 disabled:opacity-50";

function badge(status: string) {
  const c =
    status === "delivered"
      ? "bg-green-900 text-green-200"
      : status === "approved"
      ? "bg-blue-900 text-blue-200"
      : status === "rejected"
      ? "bg-red-900 text-red-200"
      : "bg-yellow-900 text-yellow-200";
  return `rounded-full px-3 py-1 text-xs font-bold uppercase ${c}`;
}

export default function AdminPage() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<"dashboard" | "websites" | "orders">(
    "dashboard"
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState<Form | null>(null);
  const [prices, setPrices] = useState<Record<number, string>>({});
  const [files, setFiles] = useState<Record<number, File | null>>({});

  const load = useCallback(async () => {
    try {
      const d = (await api("load")) as { products: Product[]; orders: Order[] };
      setProducts(d.products);
      setOrders(d.orders);
      setAuthed(true);
    } catch (e) {
      setMsg(errMsg(e));
      await supabase.auth.signOut();
      setAuthed(false);
    }
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session) await load();
      setReady(true);
    });
  }, [load]);

  async function login(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) setMsg(error.message);
    else await load();
    setBusy(false);
  }

  async function logout() {
    await supabase.auth.signOut();
    setAuthed(false);
  }

  async function run(fn: () => Promise<void>, ok: string) {
    setBusy(true);
    setMsg("");
    try {
      await fn();
      await load();
      setMsg(ok);
    } catch (e) {
      setMsg(errMsg(e));
    }
    setBusy(false);
  }

  function saveProduct() {
    if (!form) return;
    const f = form;
    if (!f.name || !f.slug || !f.demo_url) {
      setMsg("Name, slug aur demo URL zaroori hain");
      return;
    }
    run(async () => {
      await api("saveProduct", {
        product: {
          id: f.id,
          name: f.name,
          slug: f.slug,
          category: f.category,
          demo_url: f.demo_url,
          price: Number(f.price) || 0,
          original_price: Number(f.original_price) || 0,
          description: f.description,
          is_active: f.is_active,
        },
      });
      setForm(null);
    }, "Website save ho gayi ✅");
  }

  function deleteProduct(p: Product) {
    if (!confirm(`"${p.name}" delete karni hai?`)) return;
    run(async () => {
      await api("deleteProduct", { id: p.id });
    }, "Website delete ho gayi");
  }

  function savePrice(p: Product) {
    const v = Number(prices[p.id]);
    if (!(v >= 0) || prices[p.id] === undefined || prices[p.id] === "") {
      setMsg("Sahi price daalo");
      return;
    }
    run(async () => {
      await api("setPrice", { id: p.id, price: v });
      setPrices((x) => {
        const n = { ...x };
        delete n[p.id];
        return n;
      });
    }, "Price update ho gaya ✅");
  }

  function setStatus(o: Order, status: "approved" | "rejected") {
    run(async () => {
      await api("updateOrder", { orderId: o.id, status });
    }, status === "approved" ? "Payment approve ✅" : "Payment reject ❌");
  }

  function deliver(o: Order) {
    const file = files[o.id];
    if (!file) {
      setMsg("Pehle ZIP file chuno");
      return;
    }
    run(async () => {
      const up = (await api("uploadUrl", { orderId: o.id })) as {
        path: string;
        token: string;
      };
      const { error } = await supabase.storage
        .from("deliveries")
        .uploadToSignedUrl(up.path, up.token, file);
      if (error) throw error;
      await api("attachDelivery", { orderId: o.id, path: up.path });
      setFiles((x) => ({ ...x, [o.id]: null }));
    }, "ZIP deliver ho gayi ✅");
  }

  async function copyLink(o: Order) {
    const link = `${window.location.origin}/api/delivery?order=${
      o.id
    }&email=${encodeURIComponent(o.customer_email)}`;
    try {
      await navigator.clipboard.writeText(link);
      setMsg("Download link copy ho gaya ✅");
    } catch {
      setMsg(link);
    }
  }
  function notifyWA(o: Order) {
    let ph = o.customer_phone.replace(/\D/g, "");
    if (ph.length === 10) ph = "91" + ph;
    const text = `Namaste ${o.customer_name}, aapki website ZIP ready hai. Download ke liye ye link kholo: ${window.location.origin}/orders`;
    window.open(
      `https://wa.me/${ph}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }
  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-yellow-300">
        Loading...
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-5">
        <div className="gold-glow w-full max-w-md rounded-3xl border border-yellow-700/50 bg-zinc-950 p-8">
          <h1 className="gold-text text-center text-4xl font-bold">SUNNY</h1>
          <p className="mb-8 mt-2 text-center tracking-widest text-yellow-300">
            ADMIN LOGIN
          </p>
          <form onSubmit={login} className="space-y-5">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin email"
              className={inputCls}
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className={inputCls}
            />
            <button disabled={busy} className={`${btnGold} w-full p-4`}>
              {busy ? "Please wait..." : "LOGIN"}
            </button>
          </form>
          {msg && <p className="mt-4 text-center text-red-400">{msg}</p>}
          <Link href="/" className="mt-6 block text-center text-yellow-400">
            ← Back to Store
          </Link>
        </div>
      </main>
    );
  }

  const sold = orders.filter(
    (o) => o.status === "approved" || o.status === "delivered"
  );
  const stats: [string, string][] = [
    [String(products.length), "Total Websites"],
    [String(orders.length), "Total Orders"],
    [
      String(new Set(orders.map((o) => o.customer_email.toLowerCase())).size),
      "Customers",
    ],
    [String(orders.filter((o) => o.status === "pending").length), "Pending"],
    [
      "₹" + sold.reduce((a, o) => a + Number(o.amount), 0).toLocaleString(),
      "Total Sales",
    ],
    [String(orders.filter((o) => o.status === "delivered").length), "Delivered"],
  ];

  return (
    <main className="min-h-screen bg-black p-5 text-white">
      <header className="mb-6 flex items-center justify-between border-b border-yellow-700/40 pb-4">
        <h1 className="gold-text text-2xl font-bold">SUNNY ADMIN</h1>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-yellow-300">
            Store →
          </Link>
          <button onClick={logout} className="text-red-400">
            Logout
          </button>
        </div>
      </header>

      <nav className="mb-6 flex gap-2">
        {(["dashboard", "websites", "orders"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={
              tab === t
                ? "rounded-xl bg-yellow-400 px-4 py-2 font-bold capitalize text-black"
                : "rounded-xl border border-yellow-800 px-4 py-2 capitalize text-yellow-200"
            }
          >
            {t}
          </button>
        ))}
      </nav>

      {msg && (
        <p className="mb-4 rounded-xl border border-yellow-700/50 bg-zinc-900 p-3 text-sm text-yellow-200">
          {msg}
        </p>
      )}

      {tab === "dashboard" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map(([value, label]) => (
            <div
              key={label}
              className="gold-glow rounded-2xl border border-yellow-700/50 bg-zinc-950 p-6"
            >
              <h3 className="gold-text text-3xl font-bold">{value}</h3>
              <p className="mt-2 text-gray-400">{label}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "websites" && (
        <section>
          {form ? (
            <div className="space-y-3 rounded-2xl border border-yellow-700/50 bg-zinc-950 p-5">
              <h2 className="text-xl font-bold text-yellow-300">
                {form.id ? "Edit Website" : "Add Website"}
              </h2>
              <input
                className={inputCls}
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className={inputCls}
                placeholder="Slug (jaise: gym-website)"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
              />
              <input
                className={inputCls}
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
              <input
                className={inputCls}
                placeholder="Demo URL (https://...)"
                value={form.demo_url}
                onChange={(e) => setForm({ ...form, demo_url: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  className={inputCls}
                  type="number"
                  placeholder="Price"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
                <input
                  className={inputCls}
                  type="number"
                  placeholder="Original price"
                  value={form.original_price}
                  onChange={(e) =>
                    setForm({ ...form, original_price: e.target.value })
                  }
                />
              </div>
              <textarea
                className={inputCls}
                rows={3}
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
              <label className="flex items-center gap-2 text-yellow-100">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) =>
                    setForm({ ...form, is_active: e.target.checked })
                  }
                />
                Store mein dikhao (Active)
              </label>
              <div className="flex gap-3">
                <button disabled={busy} onClick={saveProduct} className={btnGold}>
                  Save
                </button>
                <button onClick={() => setForm(null)} className={btnLine}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <button onClick={() => setForm(emptyForm)} className={`${btnGold} mb-5`}>
                + Add Website
              </button>
              <div className="space-y-4">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-yellow-800/50 bg-zinc-950 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-yellow-200">{p.name}</h3>
                        <p className="text-xs text-gray-500">
                          {p.slug} · {p.category || "No category"}
                        </p>
                      </div>
                      <span
                        className={
                          p.is_active
                            ? "text-xs text-green-400"
                            : "text-xs text-red-400"
                        }
                      >
                        {p.is_active ? "Active" : "Hidden"}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-gray-400">₹</span>
                      <input
                        type="number"
                        className="w-28 rounded-lg border border-yellow-800 bg-black p-2 text-white"
                        value={prices[p.id] ?? String(p.price)}
                        onChange={(e) =>
                          setPrices({ ...prices, [p.id]: e.target.value })
                        }
                      />
                      <button
                        disabled={busy}
                        onClick={() => savePrice(p)}
                        className={btnLine}
                      >
                        Set Price
                      </button>
                    </div>
                    <div className="mt-3 flex gap-4 text-sm">
                      <button
                        className="text-yellow-300"
                        onClick={() =>
                          setForm({
                            id: p.id,
                            name: p.name,
                            slug: p.slug,
                            category: p.category ?? "",
                            demo_url: p.demo_url,
                            price: String(p.price),
                            original_price: String(p.original_price),
                            description: p.description ?? "",
                            is_active: p.is_active,
                          })
                        }
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-400"
                        onClick={() => deleteProduct(p)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
                {products.length === 0 && (
                  <p className="text-gray-400">Abhi koi website nahi hai.</p>
                )}
              </div>
            </>
          )}
        </section>
      )}

      {tab === "orders" && (
        <section className="space-y-4">
          {orders.length === 0 && (
            <p className="text-gray-400">Abhi koi order nahi aaya.</p>
          )}
          {orders.map((o) => (
            <div
              key={o.id}
              className="rounded-2xl border border-yellow-800/50 bg-zinc-950 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-yellow-200">
                  #{o.id} · {o.product_slug}
                </h3>
                <span className={badge(o.status)}>{o.status}</span>
              </div>
              <p className="mt-2 text-sm text-gray-300">
                {o.customer_name} · {o.customer_phone}
              </p>
              <p className="text-sm text-gray-400">{o.customer_email}</p>
              <p className="mt-2 text-lg font-bold text-yellow-300">
                ₹{Number(o.amount).toLocaleString()}
              </p>
              <p className="text-sm text-gray-300">
                UTR / Transaction ID:{" "}
                <span className="font-mono text-yellow-100">
                  {o.utr || "— (customer ne nahi diya)"}
                </span>
              </p>
              <p className="text-xs text-gray-500">
                {new Date(o.created_at).toLocaleString()}
              </p>

              {o.status === "pending" && (
                <div className="mt-4 flex gap-3">
                  <button
                    disabled={busy}
                    onClick={() => setStatus(o, "approved")}
                    className={btnGold}
                  >
                    Approve
                  </button>
                  <button
                    disabled={busy}
                    onClick={() => setStatus(o, "rejected")}
                    className="rounded-xl border border-red-700 px-4 py-2 text-red-300 disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              )}

              {(o.status === "approved" || o.status === "delivered") && (
                <div className="mt-4 space-y-3 border-t border-yellow-900/50 pt-4">
                  <p className="text-sm text-yellow-200">
                    {o.status === "delivered"
                      ? "ZIP deliver ho chuki hai. Nayi file se replace kar sakte ho."
                      : "ZIP file upload karo, customer ko deliver ho jayegi."}
                  </p>
                  <input
                    type="file"
                    accept=".zip,application/zip"
                    onChange={(e) =>
                      setFiles({ ...files, [o.id]: e.target.files?.[0] ?? null })
                    }
                    className="block w-full text-sm text-gray-300"
                  />
                  <div className="flex flex-wrap gap-3">
                    <button
                      disabled={busy}
                      onClick={() => deliver(o)}
                      className={btnGold}
                    >
                      Upload & Deliver
                    </button>{o.status === "delivered" && (
  <button onClick={() => notifyWA(o)} className={btnLine}>
    WhatsApp pe batao
  </button>
)}
                    {o.status === "delivered" && (
                      <button onClick={() => copyLink(o)} className={btnLine}>
Copy Download Link
</button>
)}
</div>
</div>
)}
</div>
))}
</section>
)}
</main>
);
}
