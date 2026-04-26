"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const badge: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const trustItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-navy">
      {/* ── Decorative elements ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        {/* Large semi-transparent circle top-right */}
        <div className="absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full border border-white/[0.06] bg-white/[0.02]" />

        {/* Smaller circle bottom-left */}
        <div className="absolute -bottom-20 -left-20 h-[340px] w-[340px] rounded-full border border-amber/[0.08] bg-amber/[0.03]" />

        {/* Diagonal line */}
        <div className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 rotate-12 bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
        <div className="absolute top-0 left-1/3 h-full w-px rotate-[20deg] bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />

        {/* Dot grid pattern */}
        <svg
          className="absolute top-16 right-16 h-48 w-48 opacity-[0.04]"
          viewBox="0 0 200 200"
          fill="white"
        >
          {Array.from({ length: 100 }).map((_, i) => (
            <circle
              key={i}
              cx={(i % 10) * 22 + 10}
              cy={Math.floor(i / 10) * 22 + 10}
              r="1.5"
            />
          ))}
        </svg>

        {/* Bottom-left dot grid */}
        <svg
          className="absolute bottom-24 left-8 h-36 w-36 opacity-[0.03]"
          viewBox="0 0 160 160"
          fill="white"
        >
          {Array.from({ length: 64 }).map((_, i) => (
            <circle
              key={i}
              cx={(i % 8) * 22 + 10}
              cy={Math.floor(i / 8) * 22 + 10}
              r="1.5"
            />
          ))}
        </svg>

        {/* Subtle radial glow behind content */}
        <div className="absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber/[0.04] blur-3xl" />
      </div>

      {/* ── Content ── */}
      <motion.div
        variants={staggerContainer(0.15, 0.1)}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center"
      >
        {/* Badge */}
        <motion.div variants={badge} className="mb-8 inline-block">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-sm font-medium tracking-wide text-white/80 backdrop-blur-sm">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" />
            Founded at Harvard Business School
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          variants={fadeInUp}
          className="font-heading text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Building India&apos;s Most
          <br />
          <span className="text-gradient-amber">Work-Ready</span> Graduates
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl"
        >
          From a Harvard Business School research project to India&apos;s leading
          work-readiness platform — we&apos;ve trained 500,000+ students and
          partnered with 400+ top companies.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="#programs"
            className="inline-flex h-13 items-center justify-center rounded-full bg-gradient-amber px-8 text-base font-semibold text-white shadow-lg shadow-amber/25 transition-all duration-200 hover:shadow-xl hover:shadow-amber/30 hover:brightness-110"
          >
            Explore Programs
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-13 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-8 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white/10"
          >
            Partner With Us
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          variants={staggerContainer(0.1, 0.6)}
          initial="hidden"
          animate="visible"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {[
            { label: "400+ Partners", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
            { label: "99% Placement", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
            { label: "Harvard Methodology", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
          ].map((item) => (
            <motion.div
              key={item.label}
              variants={trustItem}
              className="flex items-center gap-2 text-sm text-white/50"
            >
              <svg
                className="h-4 w-4 text-amber/70"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={item.icon}
                />
              </svg>
              {item.label}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade to white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-snow to-transparent"
      />
    </section>
  );
}
