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
          <h1 className="gold-
