
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          About SUNNY WEBSITE STORE
        </h1>

        <section className="gold-glow mt-10 rounded-2xl border border-[#d4af37]/40 bg-[#111] p-7">
          <h2 className="text-2xl font-semibold text-[#d4af37]">
            Our Vision
          </h2>

          <p className="mt-4 leading-8 text-gray-300">
            SUNNY WEBSITE STORE is a website marketplace
            created to showcase website designs and help
            customers explore digital website solutions.
          </p>

          <p className="mt-4 leading-8 text-gray-300">
            Customers can browse website previews, explore
            different categories and contact our team for
            purchase and transfer information.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-[#d4af37]">
            What We Offer
          </h2>

          <ul className="mt-4 list-disc space-y-3 pl-6 text-gray-300">
            <li>Website design showcases</li>
            <li>Live website demos</li>
            <li>Website categories and details</li>
            <li>Customer support</li>
            <li>Purchase enquiry assistance</li>
          </ul>

          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-[#a77b19] via-[#ffe9a3] to-[#a77b19] px-8 py-3 font-bold text-black"
          >
            Contact Us
          </Link>
        </section>
      </div>
    </main>
  );
}
