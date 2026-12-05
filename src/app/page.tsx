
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

export default function Home() {
  const [cart, setCart] = useState<string[]>([]);

  return (
    <main className="min-h-screen bg-black text-white">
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

      <section id="store" className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm tracking-[0.4em] text-yellow-500">
            OUR COLLECTION
          </p>
          <h2 className="gold-text text-4xl font-bold">
            Premium Websites
          </h2>
          <p className="mt-3 text-gray-400">
            Explore all 9 websites and view their live demos.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {websites.map((site) => (
            <article
              key={site.url}
              className="gold-glow overflow-hidden rounded-2xl border border-yellow-700/50 bg-gradient-to-b from-zinc-900 to-black transition duration-300 hover:-translate-y-2 hover:border-yellow-300"
            >
              <div className="flex h-44 items-center justify-center bg-gradient-to-br from-yellow-900/40 via-black to-zinc-900">
                <span className="gold-text text-6xl font-black">S</span>
              </div>

              <div className="p-6">
                <span className="rounded-full border border-yellow-700 px-3 py-1 text-xs text-yellow-300">
                  {site.category}
                </span>

                <h3 className="mt-4 min-h-14 text-xl font-bold text-yellow-100">
                  {site.name}
                </h3>

                <div className="my-5 flex items-center gap-3">
                  <span className="text-2xl font-bold text-yellow-300">
                    {site.price}
                  </span>
                  <span className="text-gray-500 line-through">
                    {site.oldPrice}
                  </span>
                  <span className="ml-auto rounded bg-red-700 px-2 py-1 text-xs font-bold">
                    50% OFF
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-yellow-500 py-3 text-center text-sm font-bold text-yellow-300 hover:bg-yellow-500/10"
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
                    className="rounded-lg bg-gradient-to-r from-yellow-600 to-yellow-300 py-3 text-sm font-bold text-black hover:brightness-110"
                  >
                    {cart.includes(site.url) ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>

                <button
                  onClick={() =>
                    alert("Checkout and payment setup will be added next.")
                  }
                  className="mt-3 w-full rounded-lg border border-yellow-600 py-3 font-bold text-yellow-300 hover:bg-yellow-500/10"
                >
                  Buy Now →
                </button>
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

  <div className="mx-auto mt-8 flex max-w-xs flex-col gap-4">

    <a
      href="https://wa.me/919005010049"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-xl border border-yellow-500 p-4 text-yellow-300 transition hover:bg-yellow-500/10"
    >
      <div className="text-3xl">🟢</div>
      <h3 className="mt-2 font-bold">WhatsApp</h3>
      <p className="text-sm">9005010049</p>
    </a>

    <a
      href="https://t.me/sunnyk900sk"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-xl border border-yellow-500 p-4 text-yellow-300 transition hover:bg-yellow-500/10"
    >
      <div className="text-3xl">✈️</div>
      <h3 className="mt-2 font-bold">Telegram</h3>
      <p className="text-sm">Business</p>
    </a>

    <a
      href="https://www.instagram.com/sunnyk900._/"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-xl border border-yellow-500 p-4 text-yellow-300 transition hover:bg-yellow-500/10"
    >
      <div className="text-3xl">📸</div>
      <h3 className="mt-2 font-bold">Instagram</h3>
      <p className="text-sm">@sunnyk900._</p>
    </a>

  </div>

  <div className="mt-10 border-t border-yellow-500/30 pt-5 text-sm text-gray-400">
    © 2026 SUNNY WEBSITE STORE
    <p className="mt-2">All Rights Reserved.</p>
  </div>

</footer>
      
      
    </main>
  );
}



