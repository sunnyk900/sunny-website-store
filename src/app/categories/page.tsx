
import Link from "next/link";

const categories = [
  { name: "Business Websites", icon: "🏢", description: "Professional business and company websites" },
  { name: "E-commerce Websites", icon: "🛍️", description: "Online stores and shopping websites" },
  { name: "Restaurant Websites", icon: "🍽️", description: "Cafe, hotel and restaurant websites" },
  { name: "Portfolio Websites", icon: "💼", description: "Personal and professional portfolios" },
  { name: "Creative Websites", icon: "✨", description: "Modern and creative website designs" },
  { name: "Service Websites", icon: "🌐", description: "Websites for services and agencies" },
];

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Website Categories
        </h1>

        <p className="mt-3 text-gray-400">
          Explore different types of website designs.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="gold-glow rounded-2xl border border-[#d4af37]/30 bg-[#111] p-7 transition hover:-translate-y-1 hover:border-[#d4af37]"
            >
              <div className="text-4xl">{category.icon}</div>
              <h2 className="mt-5 text-xl font-semibold text-[#d4af37]">
                {category.name}
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-400">
                {category.description}
              </p>
              <Link
                href="/"
                className="mt-6 inline-block text-sm text-[#ffe9a3] underline"
              >
                Explore Websites →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
