
import Link from "next/link";

export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="text-sm text-[#d4af37] hover:text-white"
        >
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          My Orders
        </h1>

        <p className="mt-3 text-gray-400">
          Track your website purchases and order details.
        </p>

        <div className="gold-glow mt-10 rounded-2xl border border-[#d4af37]/40 bg-[#111] p-8 text-center">
          <div className="text-5xl">📦</div>

          <h2 className="mt-5 text-2xl font-semibold">
            No Orders Yet
          </h2>

          <p className="mt-3 text-gray-400">
            Your purchased websites will appear here
            after your order is confirmed.
          </p>

          <Link
            href="/"
            className="mt-7 inline-block rounded-full bg-gradient-to-r from-[#a77b19] via-[#ffe9a3] to-[#a77b19] px-8 py-3 font-bold text-black"
          >
            Explore Websites
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          Order history will be connected to the database
          before the store goes live.
        </p>
      </div>
    </main>
  );
}
