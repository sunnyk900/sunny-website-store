
import Link from "next/link";

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Delivery Policy
        </h1>

        <section className="mt-10 space-y-6 rounded-2xl border border-[#d4af37]/30 bg-[#111] p-7">
          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              1. Digital Delivery
            </h2>
            <p className="mt-2 text-gray-300">
              Our store showcases digital website products.
              No physical parcel is shipped.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              2. Delivery Process
            </h2>
            <p className="mt-2 text-gray-300">
              Delivery method, timeline and included files
              will be confirmed with the customer before purchase.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              3. Order Confirmation
            </h2>
            <p className="mt-2 text-gray-300">
              Orders will be processed only after payment
              verification and confirmation of transfer terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              4. Need Help?
            </h2>
            <Link
              href="/contact"
              className="mt-2 inline-block text-[#ffe9a3] underline"
            >
              Contact Customer Support
            </Link>
          </div>
        </section>

        <p className="mt-6 text-xs text-gray-500">
          Draft policy. Confirm actual delivery timelines
          before accepting orders.
        </p>
      </div>
    </main>
  );
}
