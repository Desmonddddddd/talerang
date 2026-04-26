"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "@/lib/constants";
import {
  staggerContainer,
  staggerItem,
  fadeInUp,
  viewportOnce,
} from "@/lib/motion";

/* ── easeOutQuart ── */
function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

/* ── Animated counter hook ── */
function useAnimatedCounter(
  end: number,
  shouldStart: boolean,
  duration = 2000
) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(undefined);
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animate = useCallback(() => {
    if (prefersReduced) {
      setCount(end);
      return;
    }

    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);

      setCount(Math.round(eased * end));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [end, duration, prefersReduced]);

  useEffect(() => {
    if (!shouldStart) return;
    animate();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [shouldStart, animate]);

  return count;
}

/* ── Single stat item ── */
function StatItem({
  stat,
  shouldAnimate,
}: {
  stat: (typeof stats)[number];
  shouldAnimate: boolean;
}) {
  const count = useAnimatedCounter(stat.value, shouldAnimate);
  const Icon = stat.icon;

  // Format large numbers
  const display =
    stat.value >= 1000
      ? `${Math.floor(count / 1000).toLocaleString()},${String(count % 1000).padStart(3, "0").replace(/^0+/, "") || "000"}`
      : count.toString();

  // Simpler formatting: use toLocaleString
  const displayFormatted = count.toLocaleString();

  return (
    <motion.div
      variants={staggerItem}
      className="flex flex-col items-center text-center"
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06]">
        <Icon className="h-6 w-6 text-amber" />
      </div>
      <div className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
        {displayFormatted}
        <span className="text-amber">{stat.suffix}</span>
      </div>
      <p className="mt-2 text-base font-semibold text-white/90">{stat.label}</p>
      <p className="mt-1 text-sm text-white/50">{stat.description}</p>
    </motion.div>
  );
}

/* ── Stats section ── */
export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-gradient-navy py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6" ref={ref}>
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
            className="mb-4 inline-flex items-center rounded-full border border-amber/20 bg-amber/10 px-4 py-1.5 text-sm font-medium text-amber"
          >
            Our Impact
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-heading mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Numbers That Speak
          </motion.h2>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          variants={staggerContainer(0.08, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-8 lg:grid-cols-3"
        >
          {stats.map((stat) => (
            <StatItem
              key={stat.label}
              stat={stat}
              shouldAnimate={isInView}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
