"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Site = {
  id: number;
  name: string;
  url: string;
  category: string;
  desc: string;
  price: number;
  oldPrice: number;
};

const WA = "919005010049";
const TG = "https://t.me/sunnyk900sk";
const IG = "https://www.instagram.com/sunnyk900._/";

const sites: Site[] = [
  {
    id: 1,
    name: "Sunny Web Services",
    url: "https://sunny-web-services.vercel.app/",
    category: "Business",
    desc: "Premium black and gold website for a web design and development business.",
    price: 5900,
    oldPrice: 9000,
  },
  {
    id: 2,
    name: "Sunny Social Growth",
    url: "https://sunny-social-growth.vercel.app/",
    category: "Agency",
    desc: "Luxury website for a social media growth and promotion agency.",
    price: 6100,
    oldPrice: 12099,
  },
  {
    id: 3,
    name: "Modern Trendy Website Design",
    url: "https://modern-trendy-website-design.vercel.app/",
    category: "E-commerce",
    desc: "Luxury black and gold fashion store website for men's and women's collections.",
    price: 10399,
    oldPrice: 21799,
  },
  {
    id: 4,
    name: "Sunny Enterprises Website Help",
    url: "https://sunny-enterprises-website-help.vercel.app/",
    category: "Business",
    desc: "Clean and professional website that helps a business get online fast.",
    price: 8099,
    oldPrice: 20099,
  },
  {
    id: 5,
    name: "Sunny K",
    url: "https://sunnykcom.netlify.app/",
    category: "Portfolio",
    desc: "Modern personal website with a clean layout and strong first impression.",
    price: 7009,
    oldPrice: 15900,
  },
  {
    id: 6,
    name: "Raj Chem Coffee",
    url: "https://raj-chem-coffee.preview.emergentagent.com/",
    category: "Restaurant",
    desc: "Warm and modern website for a coffee shop and cafe.",
    price: 2500,
    oldPrice: 6699,
  },
  {
    id: 7,
    name: "Magic Light Cafe",
    url: "https://magic-light-cafe.preview.emergentagent.com/",
    category: "Restaurant",
    desc: "Elegant cafe website with menu, gallery and contact details.",
    price: 3919,
    oldPrice: 8799,
  },
  {
    id: 8,
    name: "Shine Soft Wear",
    url: "https://shine-soft-wear.preview.emergentagent.com/",
    category: "E-commerce",
    desc: "Stylish fashion website for a clothing and apparel brand.",
    price: 3019,
    oldPrice: 6099,
  },
  {
    id: 9,
    name: "GoDaddy Website",
    url: "https://site-hjyqmkwiy.godaddysites.com/",
    category: "Business",
    desc: "Simple and affordable business website, ready to launch.",
    price: 2099,
    oldPrice: 4599,
  },
];

const categories = [
  "Business",
  "E-commerce",
  "Portfolio",
  "Restaurant",
  "Agency",
  "Blog",
  "Education",
];

const initialFilters = { q: "", cat: "All", sort: "featured", min: "", max: "" };

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const off = (s: Site) => Math.round((1 - s.price / s.oldPrice) * 100);

const field =
  "h-14 w-full rounded-full border border-yellow-700/40 bg-black/40 px-5 text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-yellow-400";
const menuItem =
  "block w-full rounded-xl px-4 py-3 text-left text-zinc-200 hover:bg-yellow-500/10 hover:text-yellow-300";
const ring =
  "flex h-12 w-12 items-center justify-center rounded-full border border-yellow-700/40 bg-zinc-900/60 text-yellow-300 transition hover:border-yellow-400 hover:text-yellow-200";
const footHead =
  "font-display sc text-2xl font-bold tracking-wider text-yellow-400";
const footLink =
  "text-left text-lg text-zinc-400 transition hover:text-yellow-300";

const paths: Record<string, React.ReactNode> = {
  bag: (
    <>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  ext: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  sliders: (
    <>
      <line x1="21" x2="14" y1="4" y2="4" />
      <line x1="10" x2="3" y1="4" y2="4" />
      <line x1="21" x2="12" y1="12" y2="12" />
      <line x1="8" x2="3" y1="12" y2="12" />
      <line x1="21" x2="16" y1="20" y2="20" />
      <line x1="12" x2="3" y1="20" y2="20" />
      <line x1="14" x2="14" y1="2" y2="6" />
      <line x1="8" x2="8" y1="10" y2="14" />
      <line x1="16" x2="16" y1="18" y2="22" />
    </>
  ),
  menu: (
    <>
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  chev: <path d="m6 9 6 6 6-6" />,
  wa: (
    <>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <g transform="translate(6.6 6.6) scale(0.4)">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </g>
    </>
  ),
  tg: (
    <>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </>
  ),
  ig: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </>
  ),
};

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3">
      <span className="font-display flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-200 via-yellow-500 to-yellow-700 text-2xl font-bold text-zinc-900 shadow-[0_0_24px_rgba(212,175,55,0.35)]">
        S
      </span>
      <span className="leading-none">
        <span className="font-display block text-2xl font-bold tracking-[0.18em] text-yellow-500">
          SUNNY
        </span>
        <span className="mt-1 block text-[11px] tracking-[0.35em] text-zinc-400">
          WEBSITE STORE
        </span>
      </span>
    </a>
  );
}

function Preview({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.28);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1280));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-yellow-900/40 via-black to-zinc-900"
    >
      <span className="font-display absolute inset-0 flex items-center justify-center text-7xl text-yellow-600/40">
        S
      </span>
      <iframe
        src={url}
        title="Website preview"
        loading="lazy"
        tabIndex={-1}
        className="pointer-events-none absolute left-0 top-0 border-0"
        style={{
          width: 1280,
          height: 800,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      />
    </div>
  );
}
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
  const buy = (s: Site) =>
    openWA(`Hi, I want to buy "${s.name}" (${inr(s.price)}) from Sunny Website Store.`);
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
                  <option value="All" className="bg-zinc-900">
                    All categories
                  </option>
                  {categories.map((c) => (
                    <option key={c} value={c} className="bg-zinc-900">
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
                  <option value="featured" className="bg-zinc-900">
                    Featured
                  </option>
                  <option value="low" className="bg-zinc-900">
                    Price: Low to High
                  </option>
                  <option value="high" className="bg-zinc-900">
                    Price: High to Low
                  </option>
                  <option value="off" className="bg-zinc-900">
                    Biggest discount
                  </option>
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
                  <Preview url={s.url} />
                  <div className="absolute left-3 top-3 flex gap-2">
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
                      className="flex h-12 items-center justify-center gap-2 rounded-full border border-yellow-700/60 text-sm font-semibold text-yellow-100 transition hover:bg-yellow-500/10"
                    >
                      <Icon name={inCart ? "check" : "bag"} />
                      {inCart ? "In Cart" : "Add to Cart"}
                    </button>
                    <button
                      onClick={() => buy(s)}
                      className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-200 text-sm font-semibold text-black transition hover:brightness-110"
                    >
                      <Icon name="zap" /> Buy Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
            <footer
        id="contact"
        className="border-t border-yellow-700/20 bg-black/40 px-5 py-12"
      >
        <div className="mx-auto max-w-6xl">
          <Logo />
          <p className="mt-5 max-w-sm text-zinc-400">
            Premium black and gold websites with live demos and a one-time
            price.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={`https://wa.me/${WA}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={ring}
            >
              <Icon name="wa" className="h-6 w-6" />
            </a>
            <a
              href={TG}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className={ring}
            >
              <Icon name="tg" className="h-6 w-6" />
            </a>
            <a
              href={IG}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={ring}
            >
              <Icon name="ig" className="h-6 w-6" />
            </a>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            <div>
              <h4 className={footHead}>Store</h4>
              <ul className="mt-5 space-y-4">
                <li>
                  <a href="#store" onClick={() => showCat("All")} className={footLink}>
                    All Websites
                  </a>
                </li>
                <li>
                  <a href="#store" className={footLink}>
                    Categories
                  </a>
                </li>
                <li>
                  <button onClick={() => setCartOpen(true)} className={footLink}>
                    Shopping Cart
                  </button>
                </li>
                <li>
                  <a href="#contact" className={footLink}>
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className={footHead}>Categories</h4>
              <ul className="mt-5 space-y-4">
                {categories.map((c) => (
                  <li key={c}>
                    <a href="#store" onClick={() => showCat(c)} className={footLink}>
                      {c}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={footHead}>Account</h4>
              <ul className="mt-5 space-y-4">
                <li>
                  <button onClick={soon} className={footLink}>
                    Customer Login
                  </button>
                </li>
                <li>
                  <button onClick={soon} className={footLink}>
                    Create Account
                  </button>
                </li>
                <li>
                  <button onClick={soon} className={footLink}>
                    Track My Orders
                  </button>
                </li>
                <li>
                  <button onClick={soon} className={footLink}>
                    Admin Login
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 space-y-2 text-lg text-yellow-200">
            <p>WhatsApp: +91 90050 10049</p>
            <p>Telegram: @sunnyk900sk</p>
            <p>Instagram: @sunnyk900._</p>
          </div>

          <div className="mt-10 border-t border-yellow-700/20 pt-6 text-sm text-zinc-500">
            © 2026 Sunny Website Store. All rights reserved.
          </div>
        </div>
      </footer>

      {cartOpen && (
        <div
          className="fixed inset-0 z-[60] flex justify-end bg-black/70"
          onClick={() => setCartOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col border-l border-yellow-700/30 bg-zinc-950 p-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display sc text-3xl font-bold text-yellow-50">
                Your Cart
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close"
                className="text-zinc-400"
              >
                <Icon name="x" className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-5 flex-1 space-y-3 overflow-y-auto">
              {cartItems.length === 0 && (
                <p className="text-zinc-500">Your cart is empty.</p>
              )}
              {cartItems.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-yellow-700/30 p-4"
                >
                  <div>
                    <p className="font-semibold text-yellow-50">{s.name}</p>
                    <p className="text-yellow-500">{inr(s.price)}</p>
                  </div>
                  <button
                    onClick={() => toggleCart(s.id)}
                    className="text-sm text-zinc-400 hover:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-yellow-700/30 pt-4">
                <div className="flex items-center justify-between text-lg">
                  <span className="text-zinc-400">Total</span>
                  <span className="font-display text-3xl font-bold text-yellow-500">
                    {inr(total)}
                  </span>
                </div>
                <button
                  onClick={orderCart}
                  className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-200 font-semibold text-black transition hover:brightness-110"
                >
                  <Icon name="wa" /> Order on WhatsApp
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black shadow-lg">
          {toast}
        </div>
      )}

      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center gap-2.5">
        <a
          href={IG}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-yellow-500/60 bg-zinc-950 text-yellow-300 transition hover:scale-110"
        >
          <Icon name="ig" className="h-5 w-5" />
        </a>
        <a
          href={`https://wa.me/${WA}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-yellow-600 via-yellow-300 to-yellow-500 text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] transition hover:scale-110"
        >
          <Icon name="wa" className="h-6 w-6" />
        </a>
      </div>
    </main>
  );
}
