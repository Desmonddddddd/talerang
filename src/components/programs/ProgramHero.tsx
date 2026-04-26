"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ProgramHeroProps {
  title: string;
  tagline: string;
  audience: string;
  description: string;
  color: "amber" | "teal" | "navy";
}

const colorMap = {
  amber: {
    badge: "bg-amber/15 text-amber-light",
    tagline: "text-amber-light",
  },
  teal: {
    badge: "bg-teal/15 text-teal-light",
    tagline: "text-teal-light",
  },
  navy: {
    badge: "bg-white/10 text-white/80",
    tagline: "text-slate-light",
  },
};

export default function ProgramHero({
  title,
  tagline,
  audience,
  description,
  color,
}: ProgramHeroProps) {
  const colors = colorMap[color];

  return (
    <section className="relative overflow-hidden bg-gradient-navy pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Decorative elements */}
      <div
        className="absolute top-20 right-0 h-72 w-72 rounded-full bg-amber/5 translate-x-1/2"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-teal/5 -translate-x-1/3 translate-y-1/3"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/4 h-1 w-32 bg-white/5 -rotate-45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          animate="visible"
        >
          {/* Audience badge */}
          <motion.span
            variants={fadeInUp}
            className={cn(
              "mb-6 inline-block rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest",
              colors.badge
            )}
          >
            {audience}
          </motion.span>

          {/* Title */}
          <motion.h1
            variants={fadeInUp}
            className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white md:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={fadeInUp}
            className={cn(
              "mt-4 text-lg font-medium md:text-xl",
              colors.tagline
            )}
          >
            {tagline}
          </motion.p>

          {/* Description */}
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg"
          >
            {description}
          </motion.p>

          {/* CTA */}
          <motion.div variants={fadeInUp} className="mt-8">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-amber px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber/25 transition-all hover:shadow-xl hover:brightness-110"
            >
              Apply Now
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
