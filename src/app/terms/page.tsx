
import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Terms & Conditions
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          SUNNY WEBSITE STORE
        </p>

        <section className="mt-8 space-y-6 rounded-2xl border border-[#d4af37]/30 bg-[#111] p-6">
          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              1. Website Use
            </h2>
            <p className="mt-2 text-gray-300">
              By using this website, you agree to use
              it lawfully and provide accurate information.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              2. Website Listings
            </h2>
            <p className="mt-2 text-gray-300">
              Website previews are provided for viewing.
              Ownership, source code, domains and other
              transfer details must be confirmed before purchase.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              3. Pricing and Payment
            </h2>
            <p className="mt-2 text-gray-300">
              Final prices and accepted payment methods
              will be displayed or confirmed before an order.
              Do not consider an order confirmed until
              payment is verified.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              4. Orders and Support
            </h2>
            <p className="mt-2 text-gray-300">
              Order processing and delivery details will
              be communicated to the customer after
              the purchase terms are confirmed.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              5. Changes
            </h2>
            <p className="mt-2 text-gray-300">
              These terms may be updated when necessary.
              Updated terms will be published on this page.
            </p>
          </div>
        </section>

        <p className="mt-6 text-xs text-gray-500">
          Draft terms. Review before launching the store.
        </p>
      </div>
    </main>
  );
}
