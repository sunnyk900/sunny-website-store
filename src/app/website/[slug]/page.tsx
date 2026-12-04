
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const products = [
  {
    slug: "sunny-web-services",
    name: "Sunny Web Services",
    url: "https://sunny-web-services.vercel.app/",
    price: "₹499",
  },
  {
    slug: "sunny-social-growth",
    name: "Sunny Social Growth",
    url: "https://sunny-social-growth.vercel.app/",
    price: "₹499",
  },
  {
    slug: "modern-trendy",
    name: "Modern Trendy Website Design",
    url: "https://modern-trendy-website-design.vercel.app/",
    price: "₹399",
  },
  {
    slug: "sunny-enterprises",
    name: "Sunny Enterprises Website Help",
    url: "https://sunny-enterprises-website-help.vercel.app/",
    price: "₹399",
  },
  {
    slug: "sunny-k",
    name: "Sunny K",
    url: "https://sunnykcom.netlify.app/",
    price: "₹299",
  },
  {
    slug: "raj-chem-coffee",
    name: "Raj Chem Coffee",
    url: "https://raj-chem-coffee.preview.emergentagent.com/",
    price: "₹499",
  },
  {
    slug: "magic-light-cafe",
    name: "Magic Light Cafe",
    url: "https://magic-light-cafe.preview.emergentagent.com/",
    price: "₹399",
  },
  {
    slug: "shine-soft-wear",
    name: "Shine Soft Wear",
    url: "https://shine-soft-wear.preview.emergentagent.com/",
    price: "₹499",
  },
  {
    slug: "godaddy-website",
    name: "GoDaddy Website",
    url: "https://site-hjyqmkwiy.godaddysites.com/",
    price: "₹299",
  },
];

export default function WebsiteDetails() {
  const params = useParams();
  const slug = params.slug as string;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return <main className="min-h-screen bg-black p-10 text-center text-yellow-300">Website Not Found</main>;
  }

  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <Link href="/" className="text-yellow-400">
        ← Back to Store
      </Link>

      <section className="mx-auto mt-16 max-w-3xl rounded-3xl border border-yellow-600/50 bg-zinc-950 p-8 text-center">
        <div className="gold-text mb-6 text-7xl font-black">S</div>

        <h1 className="gold-text text-4xl font-bold">
          {product.name}
        </h1>

        <p className="mt-5 text-gray-400">
          Premium Website Collection at SUNNY WEBSITE STORE
        </p>

        <p className="mt-8 text-4xl font-bold text-yellow-300">
          {product.price}
        </p>

        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 block rounded-xl border border-yellow-500 p-4 font-bold text-yellow-300"
        >
          LIVE DEMO ↗
        </a>

        <button
          onClick={() => alert("Checkout will be activated after payment setup.")}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-600 p-4 font-bold text-black"
        >
          BUY NOW
        </button>
      </section>
    </main>
  );
}
