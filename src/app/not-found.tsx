
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-5 text-center">
      <h1 className="gold-text text-8xl font-black">404</h1>
      <h2 className="mt-5 text-3xl font-bold text-yellow-200">
        Page Not Found
      </h2>
      <p className="mt-4 text-gray-400">
        Sorry, this page does not exist.
      </p>
      <Link
        href="/"
        className="gold-glow mt-8 rounded-full bg-yellow-400 px-8 py-4 font-bold text-black"
      >
        Back to Home
      </Link>
    </main>
  );
}
