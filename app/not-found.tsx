import Link from "next/link";
import { ShieldAlert, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#000000] text-white">
      <div className="container mx-auto px-5 py-24 sm:py-32 flex flex-col items-center text-center my-auto">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-400/10 border border-amber-400/30 text-amber-400 mb-6 shadow-lg">
          <ShieldAlert className="h-10 w-10 stroke-[1.5]" />
        </div>
        <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-400">404 Error</span>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-md text-base text-gray-400 leading-relaxed">
          The security vault, product page, or document you are looking for does not exist or has been relocated.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-300"
          >
            Back to Homepage <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-700 bg-gray-900 px-6 py-3 text-sm font-bold text-white transition hover:border-amber-400"
          >
            Browse Catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
