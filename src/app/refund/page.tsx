
import Link from "next/link";

export default function RefundPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Refund Policy
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          SUNNY WEBSITE STORE
        </p>

        <section className="mt-8 space-y-6 rounded-2xl border border-[#d4af37]/30 bg-[#111] p-6">
          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              1. Before Purchase
            </h2>
            <p className="mt-2 text-gray-300">
              Customers should review the website demo,
              features, price and transfer details before
              placing an order.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              2. Refund Requests
            </h2>
            <p className="mt-2 text-gray-300">
              Contact our support team with your order
              details if you have a payment or delivery issue.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              3. Review Process
            </h2>
            <p className="mt-2 text-gray-300">
              Each request will be reviewed according to
              the confirmed purchase agreement and applicable law.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              4. Payment Issues
            </h2>
            <p className="mt-2 text-gray-300">
              If money is deducted but an order is not
              confirmed, contact support with your payment
              reference.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              5. Contact Support
            </h2>
            <a
              href="https://wa.me/9005010049"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-[#d4af37] underline"
            >
              Contact us on WhatsApp
            </a>
          </div>
        </section>

        <p className="mt-6 text-xs text-gray-500">
          Draft policy. Finalize the refund terms before
          accepting customer payments.
        </p>
      </div>
    </main>
  );
}
