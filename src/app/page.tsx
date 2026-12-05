"use client";

import { useMemo, useState } from "react";
import {
  WA,
  sites,
  categories,
  initialFilters,
  inr,
  off,
  field,
  menuItem,
  type Site,
} from "./data";
import { Icon, Logo, Preview } from "./icons";
import { Footer, Floating, CartDrawer } from "./parts";

const TG = "sunnyk900sk";

const TgIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M21.9 4.3 18.7 19.5c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.4 13.3 1.7 11.8c-1-.3-1-1 .2-1.5L20.3 3.2c.9-.3 1.6.2 1.6 1.1Z" />
  </svg>
);

export default function Home() {
  const [cart, setCart] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [f, setF] = useState(initialFilters);
  const [applied, setApplied] = useState(initialFilters);

  const list = useMemo(() => {
    const q = applied.q.trim().toLowerCase();
    const min = Number(applied.min) || 0;
    const max = Number(applied.max) || Infinity;
    let r = sites.filter(
      (s) =>
        (applied.cat === "All" || s.category === applied.cat) &&
        s.price >= min &&
        s.price <= max &&
        (!q || (s.name + " " + s.desc + " " + s.category).toLowerCase().includes(q))
    );
    if (applied.sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (applied.sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (applied.sort === "off") r = [...r].sort((a, b) => off(b) - off(a));
    return r;
  }, [applied]);

  const cartItems = sites.filter((s) => cart.includes(s.id));
  const total = cartItems.reduce((sum, s) => sum + s.price, 0);

  const notify = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 2200);
  };
  const soon = () => {
    setMenuOpen(false);
    notify("Coming soon");
  };
  const toggleCart = (id: number) =>
    setCart((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const openWA = (text: string) =>
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank");
  const openTG = (text: string) =>
    window.open(`https://t.me/${TG}?text=${encodeURIComponent(text)}`, "_blank");
  const buy = (s: Site) =>
    openWA(`Hi, I want to buy "${s.name}" (${inr(s.price)}) from Sunny Website Store.`);
  const buyTG = (s: Site) =>
    openTG(`Hi, I want to buy "${s.name}" (${inr(s.price)}) from Sunny Website Store.`);
  const orderCart = () =>
    openWA(
      `Hi, I want to buy these websites:\n${cartItems
        .map((s) => `- ${s.name} (${inr(s.price)})`)
        .join("\n")}\nTotal: ${inr(total)}`
    );
  const showCat = (c: string) => {
    const n = { ...initialFilters, cat: c };
    setF(n);
    setApplied(n);
    setMenuOpen(false);
  };

  return (
    <main
      id="top"
      className="relative isolate min-h-screen bg-[#0c0b09] text-zinc-100"
    >
      <div className="magic-bg" aria-hidden="true">
        <span className="magic-shine" />
      </div>

      <header className="sticky top-0 z-50 border-b border-yellow-700/20 bg-[#0c0b09]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Logo />
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Cart"
              className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-yellow-700/40 bg-zinc-900/60 text-yellow-300"
            >
              <Icon name="bag" className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-yellow-500 px-1 text-xs font-bold text-black">
                  {cart.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-yellow-700/40 bg-zinc-900/60 text-yellow-300"
            >
              <Icon name={menuOpen ? "x" : "menu"} className="h-6 w-6" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mx-5 mb-4 rounded-2xl border border-yellow-700/30 bg-zinc-950 p-2 text-sm">
            <a href="#store" onClick={() => showCat("All")} className={menuItem}>
              All Websites
            </a>
            <button
              onClick={() => {
                setMenuOpen(false);
                setCartOpen(true);
              }}
              className={menuItem}
            >
              Shopping Cart
            </button>
            <a href="#contact" onClick={() => setMenuOpen(false)} className={menuItem}>
              Contact Us
            </a>
            <button onClick={soon} className={menuItem}>
              Customer Login
            </button>
            <button onClick={soon} className={menuItem}>
              Create Account
            </button>
            <button onClick={soon} className={menuItem}>
              Track My Orders
            </button>
            <button onClick={soon} className={menuItem}>
              Admin Login
            </button>
          </nav>
        )}
      </header>

      <section className="relative px-5 pb-10 pt-14">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.14),transparent_70%)]" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.4em] text-yellow-500">
            THE COLLECTION
          </p>
          <h1 className="font-display sc mt-4 text-5xl font-bold text-yellow-50 md:text-7xl">
            All Websites
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-400">
            Every website comes with a live demo, complete source files and a
            one-time price in Indian Rupees.
          </p>
        </div>
      </section>

      <section id="store" className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-3xl border border-yellow-700/30 bg-zinc-950/70 p-5">
          <div className="relative">
            <Icon
              name="search"
              className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-yellow-500"
            />
            <input
              value={f.q}
              onChange={(e) => setF({ ...f, q: e.target.value })}
              placeholder="Search websites, e.g. agency, fashion, restaurant"
              className={`${field} pl-12`}
            />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-zinc-400">Category</label>
              <div className="relative">
                <select
                  value={f.cat}
                  onChange={(e) => setF({ ...f, cat: e.target.value })}
                  className={`${field} appearance-none`}
                >
                  <option value="All">All categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <Icon
                  name="chev"
                  className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-yellow-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-400">Sort by</label>
              <div className="relative">
                <select
                  value={f.sort}
                  onChange={(e) => setF({ ...f, sort: e.target.value })}
                  className={`${field} appearance-none`}
                >
                  <option value="featured">Featured</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="off">Biggest discount</option>
                </select>
                <Icon
                  name="chev"
                  className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-yellow-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:col-span-2">
              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Min price (₹)
                </label>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={f.min}
                  onChange={(e) => setF({ ...f, min: e.target.value })}
                  placeholder="0"
                  className={field}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Max price (₹)
                </label>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={f.max}
                  onChange={(e) => setF({ ...f, max: e.target.value })}
                  placeholder="Any"
                  className={field}
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => setApplied(f)}
            className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-200 font-semibold text-black transition hover:brightness-110"
          >
            <Icon name="sliders" /> Apply
          </button>
        </div>

        <p className="mt-8 text-zinc-400">
          Showing <b className="text-zinc-100">{list.length}</b>{" "}
          {list.length === 1 ? "website" : "websites"}
        </p>

        {list.length === 0 && (
          <p className="mt-6 text-zinc-500">
            No websites found. Try changing the filters.
          </p>
        )}

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => {
            const inCart = cart.includes(s.id);
            return (
              <article
                key={s.id}
                className="overflow-hidden rounded-3xl border border-yellow-700/30 bg-gradient-to-b from-zinc-900/80 to-black shadow-[0_0_40px_rgba(212,175,55,0.07)]"
              >
                <div className="relative">
                  <Preview url={s.url} light={s.light} />
                  <div className="absolute left-3 top-3 z-[3] flex gap-2">
                    <span className="rounded-full border border-yellow-600/60 bg-black/70 px-3 py-1 text-xs text-yellow-200 backdrop-blur">
                      {s.category}
                    </span>
                    <span className="rounded-full bg-yellow-500 px-3 py-1 text-xs font-bold text-black">
                      {off(s)}% OFF
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display sc text-2xl font-bold text-yellow-50">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {s.desc}
                  </p>

                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <div className="font-display text-3xl font-bold text-yellow-500">
                        {inr(s.price)}
                      </div>
                      <div className="text-sm text-zinc-500 line-through">
                        {inr(s.oldPrice)}
                      </div>
                    </div>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-yellow-100 hover:text-yellow-400"
                    >
                      Live Demo <Icon name="ext" className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <button
                      onClick={() => toggleCart(s.id)}
                      className="flex h-12 items-center justify-center gap-2 rounded-full border border-yellow-700/50 text-yellow-100 transition hover:border-yellow-400"
                    >
                      <Icon name={inCart ? "check" : "bag"} />
                      {inCart ? "In Cart" : "Add to Cart"}
                    </button>
                    <button
                      onClick={() => buy(s)}
                      className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-200 font-semibold text-black transition hover:brightness-110"
                    >
                      <Icon name="zap" /> Buy Now
                    </button>
                  </div>

                  <button
                    onClick={() => buyTG(s)}
                    className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-sky-500/50 text-sky-300 transition hover:border-sky-400"
                  >
                    <TgIcon /> Order on Telegram
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Footer onCat={showCat} onCart={() => setCartOpen(true)} onSoon={soon} />
      <Floating />

      <a
        href={`https://t.me/${TG}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
        className="fixed bottom-[104px] right-5 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg"
      >
        <TgIcon className="h-8 w-8" />
      </a>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        total={total}
        onClose={() => setCartOpen(false)}
        onRemove={toggleCart}
        onOrder={orderCart}
      />

      {toast && (
        <div className="fixed bottom-28 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-black shadow-lg">
          {toast}
        </div>
      )}
    </main>
  );
                  }
