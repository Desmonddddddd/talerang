"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { fadeInUp, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: LucideIcon;
  isDecimal?: boolean;
  light?: boolean;
}

// easeOutQuart easing function
function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function useAnimatedCounter(
  target: number,
  isInView: boolean,
  isDecimal: boolean,
  duration = 2000
) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  // Detect prefers-reduced-motion
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animate = useCallback(() => {
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let startTime: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      const current = eased * target;

      setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.round(current));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafId);
  }, [target, duration, isDecimal, prefersReducedMotion]);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      const cleanup = animate();
      return cleanup;
    }
  }, [isInView, animate]);

  return count;
}

function StatCard({
  value,
  suffix,
  label,
  description,
  icon: Icon,
  isDecimal = false,
  light = false,
}: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const count = useAnimatedCounter(value, isInView, isDecimal);

  const formattedCount = isDecimal ? count.toFixed(1) : count.toLocaleString();

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="flex flex-col items-center text-center"
    >
      {/* Icon */}
      <div
        className={cn(
          "mb-4 flex h-14 w-14 items-center justify-center rounded-2xl",
          light ? "bg-white/10" : "bg-amber/10"
        )}
      >
        <Icon
          size={28}
          className={cn(light ? "text-amber-light" : "text-amber")}
        />
      </div>

      {/* Animated number */}
      <div
        className={cn(
          "font-heading text-4xl sm:text-5xl font-bold tracking-tight",
          light ? "text-white" : "text-charcoal"
        )}
      >
        <span>{formattedCount}</span>
        <span
          className={cn(
            "text-2xl sm:text-3xl ml-0.5",
            light ? "text-amber-light" : "text-amber"
          )}
        >
          {suffix}
        </span>
      </div>

      {/* Label */}
      <p
        className={cn(
          "mt-2 text-sm font-semibold uppercase tracking-wide",
          light ? "text-white/90" : "text-charcoal"
        )}
      >
        {label}
      </p>

      {/* Description */}
      <p
        className={cn(
          "mt-1 text-sm leading-relaxed max-w-[220px]",
          light ? "text-white/60" : "text-slate"
        )}
      >
        {description}
      </p>
    </motion.div>
  );
}

export { StatCard };
export type { StatCardProps };
