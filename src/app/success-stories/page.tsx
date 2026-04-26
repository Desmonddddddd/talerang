"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Quote, Users, Building2, Star } from "lucide-react";
import { testimonials } from "@/lib/constants";
import type { Testimonial } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

/* ── Filter types ── */

type FilterType = "all" | "student" | "corporate" | "academic";

const filters: { label: string; value: FilterType }[] = [
  { label: "All Stories", value: "all" },
  { label: "Students", value: "student" },
  { label: "Corporate", value: "corporate" },
  { label: "Academic", value: "academic" },
];

/* ── Impact stats ── */

const impactStats = [
  { value: "500K+", label: "Lives Impacted", icon: Users },
  { value: "99%", label: "Placement Rate", icon: Star },
  { value: "400+", label: "Corporate Partners", icon: Building2 },
];

/* ── Type styling ── */

const typeConfig = {
  student: {
    badge: "bg-amber/10 text-amber-dark",
    dot: "bg-amber",
    accent: "border-amber/20",
  },
  corporate: {
    badge: "bg-teal/10 text-teal-dark",
    dot: "bg-teal",
    accent: "border-teal/20",
  },
  academic: {
    badge: "bg-navy/10 text-navy",
    dot: "bg-navy",
    accent: "border-navy/20",
  },
};

/* ── Page ── */

export default function SuccessStoriesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filtered =
    activeFilter === "all"
      ? testimonials
      : testimonials.filter((t) => t.type === activeFilter);

  return (
    <main>
      {/* ── 1 · Hero ── */}
      <section className="relative overflow-hidden bg-gradient-navy pt-32 pb-20 md:pt-40 md:pb-24">
        {/* Decorative */}
        <div
          className="absolute top-20 right-0 h-72 w-72 rounded-full bg-amber/5 translate-x-1/2"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-teal/5 -translate-x-1/3 translate-y-1/3"
          aria-hidden="true"
        />

        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          animate="visible"
          className="relative mx-auto max-w-4xl px-6 text-center"
        >
          <motion.span
            variants={fadeInUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-sm font-medium tracking-wide text-white/80 backdrop-blur-sm"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" />
            Real Impact, Real Stories
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white md:text-5xl lg:text-6xl"
          >
            Success{" "}
            <span className="text-gradient-amber">Stories</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg"
          >
            Hear directly from students, corporate partners, and academic
            leaders whose lives have been transformed by Talerang.
          </motion.p>
        </motion.div>
      </section>

      {/* ── 2 · Impact Stats ── */}
      <section className="border-b border-border bg-white py-12">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-8 sm:grid-cols-3"
          >
            {impactStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={staggerItem}
                  className="flex items-center justify-center gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber/10">
                    <Icon className="h-6 w-6 text-amber" />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-charcoal sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── 3 · Filter tabs + Testimonials Grid ── */}
      <section className="bg-snow py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          {/* Filter tabs */}
          <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all duration-200",
                  activeFilter === f.value
                    ? "bg-navy text-white shadow-md"
                    : "bg-white text-slate hover:bg-white hover:text-charcoal hover:shadow-sm border border-border"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            key={activeFilter}
            variants={staggerContainer(0.08, 0.1)}
            initial="hidden"
            animate="visible"
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((t, idx) => (
              <TestimonialCard key={`${t.name}-${idx}`} testimonial={t} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <p className="mt-12 text-center text-slate">
              No stories found for this category.
            </p>
          )}
        </div>
      </section>

      {/* ── 4 · CTA ── */}
      <section className="relative overflow-hidden bg-gradient-amber py-20 md:py-24">
        <div
          className="absolute top-0 right-0 h-40 w-40 rounded-full bg-white/10 translate-x-1/2 -translate-y-1/2"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-white/5 -translate-x-1/3 translate-y-1/3"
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
            Ready to Write Your Own Success Story?
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-4 max-w-xl text-base text-white/80 md:text-lg"
          >
            Join 500,000+ students who have transformed their careers with
            Talerang.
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
    </main>
  );
}

/* ── Testimonial Card ── */

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const config = typeConfig[testimonial.type];

  return (
    <motion.div
      variants={staggerItem}
      className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white p-7 card-shadow transition-all duration-300 hover:-translate-y-1 hover:card-shadow-hover"
    >
      {/* Top accent line */}
      <div
        className={cn("absolute top-0 left-0 h-1 w-full", config.dot)}
        aria-hidden="true"
      />

      {/* Type badge */}
      <span
        className={cn(
          "mb-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
          config.badge
        )}
      >
        <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
        {testimonial.type.charAt(0).toUpperCase() + testimonial.type.slice(1)}
      </span>

      {/* Decorative quote */}
      <Quote className="mb-3 h-7 w-7 text-amber/20" />

      {/* Quote text */}
      <blockquote className="flex-1 text-sm leading-relaxed text-charcoal/80 md:text-base">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Attribution */}
      <div className="mt-6 border-t border-border pt-4">
        <p className="text-sm font-semibold text-navy">{testimonial.name}</p>
        <p className="text-xs text-slate">
          {testimonial.role}, {testimonial.company}
        </p>
      </div>
    </motion.div>
  );
}
