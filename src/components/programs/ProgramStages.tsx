"use client";

import { motion } from "framer-motion";
import { CheckCircle, type LucideIcon } from "lucide-react";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface TimelineStage {
  title: string;
  duration: string;
  description: string;
  details: string[];
  icon: LucideIcon;
}

interface ProgramStagesProps {
  stages: TimelineStage[];
  color: "amber" | "teal" | "navy";
}

const colorMap = {
  amber: {
    line: "bg-amber/30",
    dot: "bg-amber",
    dotRing: "ring-amber/20",
    icon: "text-white",
    badge: "bg-amber/10 text-amber-dark",
    check: "text-amber",
  },
  teal: {
    line: "bg-teal/30",
    dot: "bg-teal",
    dotRing: "ring-teal/20",
    icon: "text-white",
    badge: "bg-teal/10 text-teal-dark",
    check: "text-teal",
  },
  navy: {
    line: "bg-navy/30",
    dot: "bg-navy",
    dotRing: "ring-navy/20",
    icon: "text-white",
    badge: "bg-navy/10 text-navy",
    check: "text-navy",
  },
};

export default function ProgramStages({ stages, color }: ProgramStagesProps) {
  const colors = colorMap[color];

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        {/* Section header */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block rounded-full bg-amber/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-dark">
            Program Structure
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-charcoal md:text-4xl">
            How It Works
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-amber" />
        </div>

        {/* Timeline */}
        <motion.div
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative"
        >
          {/* Vertical line */}
          <div
            className={cn(
              "absolute left-6 top-0 bottom-0 w-0.5 md:left-8",
              colors.line
            )}
            aria-hidden="true"
          />

          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.title}
                variants={staggerItem}
                className="relative mb-10 pl-16 md:pl-20 last:mb-0"
              >
                {/* Timeline dot */}
                <div
                  className={cn(
                    "absolute left-3 top-2 flex h-7 w-7 items-center justify-center rounded-full ring-4 md:left-5 md:h-7 md:w-7",
                    colors.dot,
                    colors.dotRing
                  )}
                >
                  <Icon size={14} className={colors.icon} />
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-border bg-white p-6 card-shadow md:p-8">
                  {/* Duration badge */}
                  <span
                    className={cn(
                      "mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium",
                      colors.badge
                    )}
                  >
                    {stage.duration}
                  </span>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-charcoal md:text-2xl">
                    {stage.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-sm text-slate md:text-base">
                    {stage.description}
                  </p>

                  {/* Details list */}
                  <ul className="mt-4 space-y-2.5">
                    {stage.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-slate"
                      >
                        <CheckCircle
                          size={16}
                          className={cn("mt-0.5 shrink-0", colors.check)}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
