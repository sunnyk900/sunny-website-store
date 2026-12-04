
"use client";

import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <header className="mb-10 flex items-center justify-between border-b border-yellow-700/40 pb-5">
        <h1 className="gold-text text-3xl font-bold">
          SUNNY ADMIN
        </h1>
        <Link href="/" className="text-yellow-300">
          View Store →
        </Link>
      </header>

      <h2 className="mb-2 text-3xl font-bold text-yellow-200">
        Dashboard
      </h2>
      <p className="mb-8 text-gray-400">
        Welcome to SUNNY WEBSITE STORE Admin Panel.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["9", "Total Websites"],
          ["0", "Total Orders"],
          ["0", "Customers"],
          ["0", "Pending Orders"],
          ["0", "Total Sales"],
          ["Active", "Store Status"],
        ].map(([value, label]) => (
          <div
            key={label}
            className="gold-glow rounded-2xl border border-yellow-700/50 bg-zinc-950 p-7"
          >
            <h3 className="gold-text text-3xl font-bold">
              {value}
            </h3>
            <p className="mt-3 text-gray-400">{label}</p>
          </div>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-yellow-700/50 bg-zinc-950 p-6">
        <h2 className="mb-5 text-xl font-bold text-yellow-300">
          Store Management
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Manage Websites",
            "Manage Prices",
            "Manage Orders",
            "Manage Customers",
            "Payment Settings",
            "Store Settings",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-yellow-800/50 p-5 text-yellow-100"
            >
              {item} →
            </div>
          ))}
        </div>
      </section>

      <p className="mt-8 text-xs text-gray-500">
        Admin interface preview. Secure login and database
        permissions will be configured before public launch.
      </p>
    </main>
  );
}
