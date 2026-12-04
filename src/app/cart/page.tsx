
import Link from "next/link";

export default function CartPage() {
  return (
    <main className="min-h-screen bg-black px-5 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-yellow-400">
          ← Continue Shopping
        </Link>

        <h1 className="gold-text mt-10 text-5xl font-bold">
          MY SHOPPING CART
        </h1>

        <div className="gold-glow mt-10 rounded-2xl border border-yellow-700/50 bg-zinc-950 p-10 text-center">
          <div className="text-6xl">🛒</div>

          <h2 className="mt-5 text-2xl font-bold text-yellow-200">
            Your Cart
          </h2>

          <p className="mt-3 text-gray-400">
            Your selected websites will appear here.
          </p>

          <Link
            href="/"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-600 px-8 py-4 font-bold text-black"
          >
            EXPLORE WEBSITES
          </Link>
        </div>
      </div>
    </main>
  );
}
