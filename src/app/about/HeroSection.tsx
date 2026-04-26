"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";

import type { Variants } from "framer-motion";

const badge: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-navy">
      {/* Decorative elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <div className="absolute -top-24 -right-24 h-[400px] w-[400px] rounded-full border border-white/[0.06] bg-white/[0.02]" />
        <div className="absolute -bottom-16 -left-16 h-[280px] w-[280px] rounded-full border border-amber/[0.08] bg-amber/[0.03]" />
        <div className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 rotate-12 bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber/[0.03] blur-3xl" />
      </div>

      {/* Content */}
      <motion.div
        variants={staggerContainer(0.15, 0.1)}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center sm:py-28"
      >
        {/* Badge */}
        <motion.div variants={badge} className="mb-6 inline-block">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-sm font-medium tracking-wide text-white/80 backdrop-blur-sm">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" />
            Our Story
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          variants={fadeInUp}
          className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
        >
          From Harvard to India&apos;s Leading
          <br />
          <span className="text-gradient-amber">Work-Readiness</span> Platform
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg"
        >
          What started as a research project at Harvard Business School in 2013
          has grown into India&apos;s most trusted work-readiness platform —
          bridging the gap between education and employment for over half a
          million learners.
        </motion.p>
      </motion.div>

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-white to-transparent"
      />
    </section>
  );
}
