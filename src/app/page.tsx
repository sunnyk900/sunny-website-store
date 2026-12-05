"use client";

import { useState } from "react";

const websites = [
  {
    name: "Sunny Web Services",
    url: "https://sunny-web-services.vercel.app/",
    category: "Business Website",
    price: "₹5900",
    oldPrice: "₹9000",
  },
  {
    name: "Sunny Social Growth",
    url: "https://sunny-social-growth.vercel.app/",
    category: "Digital Marketing",
    price: "₹6100",
    oldPrice: "₹12099",
  },
  {
    name: "Modern Trendy Website Design",
    url: "https://modern-trendy-website-design.vercel.app/",
    category: "Modern Website",
    price: "₹10399",
    oldPrice: "₹21799",
  },
  {
    name: "Sunny Enterprises Website Help",
    url: "https://sunny-enterprises-website-help.vercel.app/",
    category: "Business Website",
    price: "₹8099",
    oldPrice: "₹20099",
  },
  {
    name: "Sunny K",
    url: "https://sunnykcom.netlify.app/",
    category: "Website",
    price: "₹7009",
    oldPrice: "₹15900",
  },
  {
    name: "Raj Chem Coffee",
    url: "https://raj-chem-coffee.preview.emergentagent.com/",
    category: "Cafe Website",
    price: "₹2500",
    oldPrice: "₹6699",
  },
  {
    name: "Magic Light Cafe",
    url: "https://magic-light-cafe.preview.emergentagent.com/",
    category: "Cafe Website",
    price: "₹3919",
    oldPrice: "₹8799",
  },
  {
    name: "Shine Soft Wear",
    url: "https://shine-soft-wear.preview.emergentagent.com/",
    category: "Fashion Website",
    price: "₹3019",
    oldPrice: "₹6099",
  },
  {
    name: "GoDaddy Website",
    url: "https://site-hjyqmkwiy.godaddysites.com/",
    category: "Business Website",
    price: "₹2099",
    oldPrice: "₹4599",
  },
];

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-6 w-6",
};

function WhatsAppIcon() {
  return (
    <svg {...iconProps}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <g transform="translate(6.6 6.6) scale(0.4)">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </g>
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg {...iconProps}>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function GoldRing({ children }: { children: React.ReactNode }) {
  return (
    <span className="gold-glow flex h-14 w-14 shrink-0 rounded-full bg-gradient-to-br from-yellow-700 via-yellow-300 to-yellow-600 p-[2px]">
      <span className="flex h-full w-full items-center justify-center rounded-full bg-zinc-950 text-yellow-300">
        {children}
      </span>
    </span>
  );
}
export default function Home() {
  const [cart, setCart] = useState<string[]>([]);

  return (
    <main className="relative isolate min-h-screen bg-black text-white">
      <div className="magic-bg" aria-hidden="true">
        <span className="magic-shine" />
      </div>

      <header className="sticky top-0 z-50 border-b border-yellow-700/40 bg-black/95 px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-yellow-400 text-3xl font-bold text-yellow-300">
              S
            </span>
            <span>
              <span className="gold-text block text-xl font-bold tracking-widest">
                SUNNY
              </span>
              <span className="text-xs tracking-[0.3em] text-yellow-200">
                WEBSITE STORE
              </span>
            </span>
          </a>
          <div className="text-sm text-yellow-300">
            🛒 Cart ({cart.length})
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden px-5 py-24 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#a8791930,_transparent_65%)]" />
        <div className="relative mx-auto max-w-4xl">
          <p className="mb-5 tracking-[0.5em] text-yellow-400">
            ✨ PREMIUM DIGITAL MARKETPLACE ✨
          </p>
          <h1 className="gold-text mb-6 text-5xl font-black md:text-7xl">
            SUNNY WEBSITE STORE
          </h1>
          <p className="mb-9 text-lg text-gray-300">
            Discover premium websites. Choose your dream website.
          </p>
          <a
            href="#store"
            className="gold-glow inline-block rounded-full bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-600 px-9 py-4 font-bold text-black transition hover:scale-105"
          >
            EXPLORE WEBSITES →
          </a>
        </div>
      </section>

      <section id="store" className="mx-auto max-w-7xl px-3 py-10">
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs tracking-[0.4em] text-yellow-500">
            OUR COLLECTION
          </p>
          <h2 className="gold-text text-3xl font-bold">Premium Websites</h2>
          <p className="mt-2 text-sm text-gray-400">
            Explore all 9 websites and view their live demos.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {websites.map((site) => (
            <article
              key={site.url}
              className="gold-glow overflow-hidden rounded-xl border border-yellow-700/50 bg-gradient-to-b from-zinc-900 to-black transition duration-300 hover:-translate-y-1 hover:border-yellow-300"
            >
              <div className="flex h-24 items-center justify-center bg-gradient-to-br from-yellow-900/40 via-black to-zinc-900">
                <span className="gold-text text-4xl font-black">S</span>
              </div>

              <div className="p-3">
                <span className="rounded-full border border-yellow-700 px-2 py-0.5 text-[10px] text-yellow-300">
                  {site.category}
                </span>

                <h3 className="mt-2 min-h-10 text-sm font-bold leading-tight text-yellow-100">
                  {site.name}
                </h3>

                <div className="my-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-lg font-bold text-yellow-300">
                    {site.price}
                  </span>
                  <span className="text-xs text-gray-500 line-through">
                    {site.oldPrice}
                  </span>
                  <span className="rounded bg-red-700 px-1.5 py-0.5 text-[10px] font-bold">
                    50% OFF
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-yellow-500 py-2 text-center text-xs font-bold text-yellow-300 hover:bg-yellow-500/10"
                  >
                    Live Demo ↗
                  </a>

                  <button
                    onClick={() =>
                      setCart((current) =>
                        current.includes(site.url)
                          ? current
                          : [...current, site.url]
                      )
                    }
                    className="rounded-md bg-gradient-to-r from-yellow-600 to-yellow-300 py-2 text-xs font-bold text-black hover:brightness-110"
                  >
                    {cart.includes(site.url) ? "Added ✓" : "Add to Cart"}
                  </button>

                  <button
                    onClick={() =>
                      alert("Checkout and payment setup will be added next.")
                    }
                    className="rounded-md border border-yellow-600 py-2 text-xs font-bold text-yellow-300 hover:bg-yellow-500/10"
                  >
                    Buy Now →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
            <footer className="mt-16 border-t border-yellow-500/50 bg-gradient-to-b from-zinc-900 to-black px-5 py-12 text-center">
        <h2 className="text-3xl font-bold text-yellow-400">
          SUNNY WEBSITE STORE 👑
        </h2>

        <p className="mt-3 text-yellow-100">
          Premium Websites. Golden Experience.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="https://wa.me/919005010049"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="transition hover:scale-110"
          >
            <GoldRing>
              <WhatsAppIcon />
            </GoldRing>
          </a>

          <a
            href="https://t.me/sunnyk900sk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="transition hover:scale-110"
          >
            <GoldRing>
              <TelegramIcon />
            </GoldRing>
          </a>

          <a
            href="https://www.instagram.com/sunnyk900._/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="transition hover:scale-110"
          >
            <GoldRing>
              <InstagramIcon />
            </GoldRing>
          </a>
        </div>

        <div className="mt-10 border-t border-yellow-500/30 pt-5 text-sm text-gray-400">
          © 2026 SUNNY WEBSITE STORE
          <p className="mt-2">All Rights Reserved.</p>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center gap-2.5">
        <a
          href="https://www.instagram.com/sunnyk900._/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-yellow-500/60 bg-zinc-950 text-yellow-300 transition hover:scale-110 [&_svg]:h-5 [&_svg]:w-5"
        >
          <InstagramIcon />
        </a>
        <a
          href="https://wa.me/919005010049"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="gold-glow flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-yellow-600 via-yellow-300 to-yellow-500 text-black transition hover:scale-110 [&_svg]:h-6 [&_svg]:w-6"
        >
          <WhatsAppIcon />
        </a>
      </div>
    </main>
  );
}
