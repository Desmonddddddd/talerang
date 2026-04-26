"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInUp, viewportOnce } from "@/lib/motion";

interface ProgramCTAProps {
  title: string;
  subtitle: string;
}

export default function ProgramCTA({ title, subtitle }: ProgramCTAProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-amber py-20 md:py-24">
      {/* Decorative shapes */}
      <div
        className="absolute top-0 right-0 h-40 w-40 rounded-full bg-white/10 translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-white/5 -translate-x-1/3 translate-y-1/3"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-1/4 h-24 w-24 rounded-full bg-white/5"
        aria-hidden="true"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <motion.h2
          variants={fadeInUp}
          className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white md:text-4xl lg:text-5xl"
        >
          {title}
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-4 max-w-xl text-base text-white/80 md:text-lg"
        >
          {subtitle}
        </motion.p>

        <motion.div variants={fadeInUp} className="mt-8">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-amber-dark shadow-lg transition-all hover:shadow-xl hover:bg-snow"
          >
            Apply Now
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
