import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Story from "@/components/about/Story";
import Team from "@/components/about/Team";
import Awards from "@/components/about/Awards";
import { HeroSection } from "./HeroSection";
import { MissionSection } from "./MissionSection";
import { ValuesSection } from "./ValuesSection";

/* ── Metadata ── */

export const metadata: Metadata = {
  title: "About Talerang",
  description:
    "Learn about Talerang's journey from a Harvard Business School research project to India's leading work-readiness platform.",
};

/* ── Page ── */

export default function AboutPage() {
  return (
    <main>
      {/* 1 — Hero */}
      <HeroSection />

      {/* 2 — Mission */}
      <MissionSection />

      {/* 3 — Values */}
      <ValuesSection />

      {/* 4 — Story (timeline) */}
      <Story />

      {/* 5 — Team */}
      <Team />

      {/* 6 — Awards */}
      <Awards />

      {/* 7 — CTA */}
      <section className="bg-gradient-navy py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Want to learn more?{" "}
            <span className="text-gradient-amber">Get in touch.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            Whether you&apos;re a student, a college, or a corporate partner —
            we&apos;d love to hear from you.
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-amber px-8 text-base font-semibold text-white shadow-lg shadow-amber/25 transition-all duration-200 hover:shadow-xl hover:shadow-amber/30 hover:brightness-110"
          >
            Contact Us
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}
