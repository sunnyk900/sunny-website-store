
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Privacy Policy
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          SUNNY WEBSITE STORE
        </p>

        <section className="mt-8 space-y-6 rounded-2xl border border-[#d4af37]/30 bg-[#111] p-6">
          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              1. Information We Collect
            </h2>
            <p className="mt-2 text-gray-300">
              We may collect your name, email address,
              mobile number and order details when you
              use our website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              2. How We Use Information
            </h2>
            <p className="mt-2 text-gray-300">
              Information may be used to respond to
              enquiries, process orders and provide
              customer support.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              3. Data Security
            </h2>
            <p className="mt-2 text-gray-300">
              We will take reasonable steps to protect
              customer information from unauthorized access.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              4. Third-Party Services
            </h2>
            <p className="mt-2 text-gray-300">
              Payment and hosting providers may process
              information according to their own policies.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#d4af37]">
              5. Contact
            </h2>
            <p className="mt-2 text-gray-300">
              For privacy questions, contact us through
              our Contact Us page.
            </p>
          </div>
        </section>

        <p className="mt-6 text-xs text-gray-500">
          This is a draft policy. Review and finalize it
          before accepting customer orders.
        </p>
      </div>
    </main>
  );
}
