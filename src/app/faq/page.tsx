
import Link from "next/link";

const faqs = [
  {
    question: "What is SUNNY WEBSITE STORE?",
    answer: "It is a marketplace where customers can explore website designs and live demos."
  },
  {
    question: "Can I view a website before buying?",
    answer: "Yes. Use the Live Demo link to preview an available website."
  },
  {
    question: "How can I purchase a website?",
    answer: "Contact our team to confirm the price, ownership rights, included files and transfer details before payment."
  },
  {
    question: "How will I receive my website?",
    answer: "The delivery method and timeline will be agreed with you before purchase."
  },
  {
    question: "How can I contact support?",
    answer: "Visit our Contact Us page to reach our support team."
  },
  {
    question: "Are payments available now?",
    answer: "Online payment is not connected yet. Please confirm payment arrangements with support."
  }
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-12 text-[#f8e7bd]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#d4af37]">
          ← Back to Store
        </Link>

        <h1 className="gold-text mt-8 text-4xl font-bold">
          Frequently Asked Questions
        </h1>

        <div className="mt-10 space-y-5">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="gold-glow rounded-xl border border-[#d4af37]/30 bg-[#111] p-6"
            >
              <summary className="cursor-pointer font-semibold text-[#d4af37]">
                {faq.question}
              </summary>
              <p className="mt-4 leading-7 text-gray-300">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </main>
  );
}
