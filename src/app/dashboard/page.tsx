
import Link from "next/link";

const items = [
  { title: "My Orders", description: "View your purchases", href: "/orders", icon: "📦" },
  { title: "My Wishlist", description: "View saved websites", href: "/wishlist", icon: "❤️" },
  { title: "Browse Websites", description: "Explore the store", href: "/", icon: "🌐" },
  { title: "My Account", description: "Login or register", href: "/login", icon: "👤" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Customer Dashboard
        </h1>

        <p className="mt-3 text-gray-400">
          Welcome to your SUNNY WEBSITE STORE account.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="gold-glow rounded-2xl border border-[#d4af37]/30 bg-[#111] p-7 transition hover:-translate-y-1 hover:border-[#d4af37]"
            >
              <div className="text-4xl">{item.icon}</div>
              <h2 className="mt-5 text-xl font-semibold text-[#d4af37]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                {item.description}
              </p>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-xs text-gray-500">
          Demo dashboard. Customer login, order history
          and account data will be connected securely later.
        </p>
      </div>
    </main>
  );
}
