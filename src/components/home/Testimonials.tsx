"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { testimonials } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const typeConfig = {
  student: { dot: "bg-amber", label: "Student" },
  corporate: { dot: "bg-teal", label: "Corporate" },
  academic: { dot: "bg-navy", label: "Academic" },
};

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 360;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-snow py-24 sm:py-32">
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
            className="mb-4 inline-flex items-center rounded-full border border-teal/20 bg-teal/5 px-4 py-1.5 text-sm font-medium text-teal-dark"
          >
            What They Say
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-heading mt-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
          >
            Trusted by Students, Corporates, and Academics
          </motion.h2>
        </motion.div>

        {/* Carousel scroll buttons (mobile/tablet) */}
        <div className="mb-4 flex justify-end gap-2 lg:hidden">
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll testimonials left"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white transition-colors hover:border-amber/40 hover:bg-amber/5"
          >
            <svg
              className="h-5 w-5 text-charcoal"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll testimonials right"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white transition-colors hover:border-amber/40 hover:bg-amber/5"
          >
            <svg
              className="h-5 w-5 text-charcoal"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Cards — horizontal scroll mobile, 3-col grid desktop */}
        <motion.div
          ref={scrollRef}
          variants={staggerContainer(0.1, 0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-none lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
        >
          {testimonials.map((t, i) => {
            const config = typeConfig[t.type];

            return (
              <motion.div
                key={i}
                variants={staggerItem}
                className="w-[320px] flex-shrink-0 snap-start lg:w-auto"
              >
                <div className="relative flex h-full flex-col rounded-2xl border border-border bg-white p-7 card-shadow transition-shadow duration-300 hover:card-shadow-hover">
                  {/* Decorative quote */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-5 font-heading text-6xl leading-none text-amber/[0.12] select-none"
                  >
                    &ldquo;
                  </span>

                  {/* Quote text */}
                  <blockquote className="relative flex-1 text-[0.95rem] leading-relaxed text-charcoal/90">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Divider */}
                  <div className="my-5 h-px w-full bg-border" />

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    {/* Type dot */}
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full flex-shrink-0",
                        config.dot
                      )}
                      title={config.label}
                    />
                    <div>
                      <p className="text-sm font-semibold text-charcoal">
                        {t.name}
                      </p>
                      <p className="text-xs text-slate">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Legend */}
        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-slate">
          {Object.entries(typeConfig).map(([key, val]) => (
            <span key={key} className="flex items-center gap-1.5 capitalize">
              <span className={cn("h-2 w-2 rounded-full", val.dot)} />
              {val.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
