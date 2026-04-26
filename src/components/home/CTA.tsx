"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-amber py-24 sm:py-32">
      {/* ── Decorative shapes ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        {/* Large circle top-right */}
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/[0.08]" />

        {/* Small circle bottom-left */}
        <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/[0.06]" />

        {/* Diagonal stripe */}
        <div className="absolute top-0 right-1/3 h-full w-px rotate-12 bg-white/[0.08]" />

        {/* Dot pattern */}
        <svg
          className="absolute bottom-8 right-12 h-32 w-32 opacity-[0.06]"
          viewBox="0 0 140 140"
          fill="white"
        >
          {Array.from({ length: 49 }).map((_, i) => (
            <circle
              key={i}
              cx={(i % 7) * 22 + 10}
              cy={Math.floor(i / 7) * 22 + 10}
              r="1.5"
            />
          ))}
        </svg>
      </div>

      {/* ── Content ── */}
      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 mx-auto max-w-3xl px-6 text-center"
      >
        <motion.h2
          variants={fadeInUp}
          className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          Ready to Become Work-Ready?
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85"
        >
          Join 500,000+ students who transformed their careers with Talerang.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/contact"
            className="inline-flex h-13 items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-amber-dark shadow-lg transition-all duration-200 hover:bg-snow hover:shadow-xl"
          >
            Apply Now
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-13 items-center justify-center rounded-full border-2 border-white/30 px-8 text-base font-semibold text-white transition-all duration-200 hover:border-white/60 hover:bg-white/10"
          >
            Contact Us
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
