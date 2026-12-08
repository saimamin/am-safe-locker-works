import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-24 text-center text-foreground">
      <span className="eyebrow">404 · Page Not Found</span>
      <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-balance sm:text-5xl">
        This vault door isn&apos;t on our <span className="text-accent-text">manifest.</span>
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        The equipment page or link you requested has moved or does not exist. Explore our active
        manufacturing catalog below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back Home
        </Link>
        <Link href="/shop" className="btn-ghost">
          Explore Catalog
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
