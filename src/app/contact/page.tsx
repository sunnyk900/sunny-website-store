
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Contact Us
        </h1>

        <p className="mt-3 text-gray-400">
          Have a question about SUNNY WEBSITE STORE?
          Get in touch with us.
        </p>

        <div className="gold-glow mt-10 space-y-6 rounded-2xl border border-[#d4af37]/40 bg-[#111] p-7">
          <div>
            <h2 className="text-lg font-semibold text-[#d4af37]">
              WhatsApp Support
            </h2>
            <a
              href="https://wa.me/9005010049"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-gray-300 underline"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[#d4af37]">
              Instagram
            </h2>
            <a
              href="https://www.instagram.com/_sunnyk900_/"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-gray-300 underline"
            >
              Visit Instagram
            </a>
          </div>

          <p className="text-sm text-gray-500">
            Support hours and email support details
            will be added soon.
          </p>
        </div>
      </div>
    </main>
  );
}
