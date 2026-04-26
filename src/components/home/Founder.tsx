"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { founder } from "@/lib/constants";
import {
  slideInLeft,
  slideInRight,
  staggerContainer,
  staggerItem,
  fadeInUp,
  viewportOnce,
} from "@/lib/motion";

export default function Founder() {
  return (
    <section className="bg-snow py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ── Left: Content ── */}
          <motion.div
            variants={staggerContainer(0.12, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {/* Badge */}
            <motion.span
              variants={slideInLeft}
              className="mb-4 inline-flex items-center rounded-full border border-amber/20 bg-amber/5 px-4 py-1.5 text-sm font-medium text-amber-dark"
            >
              Our Founder
            </motion.span>

            {/* Name */}
            <motion.h2
              variants={slideInLeft}
              className="font-heading mt-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
            >
              {founder.name}
            </motion.h2>

            {/* Role */}
            <motion.p
              variants={slideInLeft}
              className="mt-2 text-lg font-medium text-amber"
            >
              {founder.role}
            </motion.p>

            {/* Bio paragraphs */}
            {founder.bio.map((paragraph, i) => (
              <motion.p
                key={i}
                variants={fadeInUp}
                className="mt-4 leading-relaxed text-slate"
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Achievements */}
            <motion.div
              variants={staggerContainer(0.06, 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {founder.achievements.map((item) => (
                <motion.div
                  key={item}
                  variants={staggerItem}
                  className="flex items-start gap-2.5"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal" />
                  <span className="text-sm leading-snug text-charcoal/80">
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Photo placeholder ── */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex items-center justify-center"
          >
            <div className="relative flex aspect-[3/4] w-full max-w-md items-center justify-center overflow-hidden rounded-3xl bg-navy-light">
              {/* Decorative ring */}
              <div
                aria-hidden="true"
                className="absolute -bottom-12 -right-12 h-56 w-56 rounded-full border border-amber/10"
              />
              <div
                aria-hidden="true"
                className="absolute -top-8 -left-8 h-40 w-40 rounded-full border border-white/[0.05]"
              />

              {/* Dot grid overlay */}
              <svg
                aria-hidden="true"
                className="absolute top-8 right-8 h-24 w-24 opacity-[0.04]"
                viewBox="0 0 100 100"
                fill="white"
              >
                {Array.from({ length: 25 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={(i % 5) * 22 + 10}
                    cy={Math.floor(i / 5) * 22 + 10}
                    r="1.5"
                  />
                ))}
              </svg>

              {/* Initials avatar */}
              <div className="flex flex-col items-center gap-4">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-amber shadow-lg shadow-amber/20">
                  <span className="font-heading text-4xl font-bold text-white">
                    SR
                  </span>
                </div>
                <div className="text-center">
                  <p className="text-base font-semibold text-white/80">
                    {founder.name}
                  </p>
                  <p className="mt-1 text-sm text-white/40">
                    {founder.role}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
