"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { awards } from "@/lib/constants";
import {
  staggerContainer,
  staggerItem,
  fadeInUp,
  viewportOnce,
} from "@/lib/motion";

/* ── Award card ── */

function AwardCard({
  award,
}: {
  award: (typeof awards)[number];
}) {
  return (
    <motion.div
      variants={staggerItem}
      className="group relative flex gap-5 rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:border-amber/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber/5"
    >
      {/* Icon */}
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber/10 transition-colors duration-300 group-hover:bg-amber/20">
        <Trophy className="h-5 w-5 text-amber" />
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <h3 className="font-heading text-base font-semibold text-charcoal sm:text-lg">
            {award.title}
          </h3>
          <span className="shrink-0 rounded-full bg-navy/10 px-2.5 py-0.5 text-[11px] font-semibold text-navy">
            {award.year}
          </span>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-slate">
          {award.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ── Awards section ── */

export default function Awards() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        {/* Section heading */}
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <motion.span
            variants={fadeInUp}
            className="mb-4 inline-block rounded-full bg-amber/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-dark"
          >
            Recognition
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
          >
            Awards &{" "}
            <span className="text-gradient-amber">Recognition</span>
          </motion.h2>

          <motion.div
            variants={fadeInUp}
            className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-amber"
          />

          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg"
          >
            Recognised by leading institutions and platforms for our impact
            on education and employability in India.
          </motion.p>
        </motion.div>

        {/* Awards grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {awards.map((award) => (
            <AwardCard key={award.title} award={award} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
