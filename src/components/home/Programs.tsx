"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { programs } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  hoverLift,
  viewportOnce,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const colorMap = {
  amber: {
    bg: "bg-amber/10",
    text: "text-amber",
    border: "group-hover:border-amber/30",
    badge: "bg-amber/10 text-amber-dark",
  },
  teal: {
    bg: "bg-teal/10",
    text: "text-teal",
    border: "group-hover:border-teal/30",
    badge: "bg-teal/10 text-teal-dark",
  },
  navy: {
    bg: "bg-navy/10",
    text: "text-navy",
    border: "group-hover:border-navy/30",
    badge: "bg-navy/10 text-navy",
  },
};

export default function Programs() {
  return (
    <section id="programs" className="bg-snow py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <motion.span
            variants={fadeInUp}
            className="mb-4 inline-flex items-center rounded-full border border-amber/20 bg-amber/5 px-4 py-1.5 text-sm font-medium text-amber-dark"
          >
            Our Programs
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-heading mt-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
          >
            Pathways to Your Career
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-lg leading-relaxed text-slate"
          >
            From school students to graduates, we have a program designed to
            make you truly work-ready — with real skills, real internships, and
            real results.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2"
        >
          {programs.map((program) => {
            const colors = colorMap[program.color];
            const Icon = program.icon;

            return (
              <motion.div
                key={program.slug}
                variants={staggerItem}
                {...hoverLift}
                className="group"
              >
                <Link href={program.href} className="block h-full">
                  <div
                    className={cn(
                      "relative h-full rounded-2xl border border-border bg-white p-8 transition-all duration-300",
                      "card-shadow hover:card-shadow-hover",
                      colors.border
                    )}
                  >
                    {/* Icon */}
                    <div
                      className={cn(
                        "mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl",
                        colors.bg
                      )}
                    >
                      <Icon className={cn("h-6 w-6", colors.text)} />
                    </div>

                    {/* Audience badge */}
                    <span
                      className={cn(
                        "mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
                        colors.badge
                      )}
                    >
                      {program.audience}
                    </span>

                    {/* Title */}
                    <h3 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
                      {program.title}
                    </h3>

                    {/* Tagline */}
                    <p className="mt-1 text-sm font-medium text-slate-light italic">
                      {program.tagline}
                    </p>

                    {/* Description */}
                    <p className="mt-3 leading-relaxed text-slate">
                      {program.description}
                    </p>

                    {/* Link */}
                    <span
                      className={cn(
                        "mt-5 inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-200",
                        colors.text
                      )}
                    >
                      Learn More
                      <svg
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
