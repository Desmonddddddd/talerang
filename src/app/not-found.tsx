import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-snow flex items-center justify-center px-4">
      <div className="max-w-lg text-center">
        {/* Large 404 */}
        <div className="relative mb-8">
          <span
            className="text-[12rem] font-bold text-navy/5 leading-none select-none font-[family-name:var(--font-heading)]"
            aria-hidden="true"
          >
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-amber/10 flex items-center justify-center">
              <Home size={32} className="text-amber" />
            </div>
          </div>
        </div>

        <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-charcoal mb-4">
          Page Not Found
        </h1>
        <p className="text-slate text-lg mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-amber text-white px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border-2 border-navy text-navy px-6 py-3 rounded-xl font-semibold text-sm hover:bg-navy/5 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
