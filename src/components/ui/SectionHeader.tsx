"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

function SectionHeader({
  badge,
  title,
  titleHighlight,
  subtitle,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  // Split the title around the highlighted portion
  const renderTitle = () => {
    if (!titleHighlight) {
      return title;
    }

    const idx = title.indexOf(titleHighlight);
    if (idx === -1) {
      return title;
    }

    const before = title.slice(0, idx);
    const after = title.slice(idx + titleHighlight.length);

    return (
      <>
        {before}
        <span className="text-gradient-amber">{titleHighlight}</span>
        {after}
      </>
    );
  };

  return (
    <motion.div
      variants={staggerContainer(0.12, 0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        align === "left" && "text-left"
      )}
    >
      {/* Badge */}
      <motion.span
        variants={fadeInUp}
        className={cn(
          "inline-block rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest mb-4",
          light
            ? "bg-white/10 text-white/80"
            : "bg-amber/10 text-amber-dark"
        )}
      >
        {badge}
      </motion.span>

      {/* Title */}
      <motion.h2
        variants={fadeInUp}
        className={cn(
          "font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight",
          light ? "text-white" : "text-charcoal"
        )}
      >
        {renderTitle()}
      </motion.h2>

      {/* Amber divider */}
      <motion.div
        variants={fadeInUp}
        className={cn(
          "mt-5 mb-4 h-1 w-16 rounded-full bg-gradient-amber",
          align === "center" && "mx-auto"
        )}
      />

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className={cn(
            "text-base sm:text-lg leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            light ? "text-white/70" : "text-slate"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

export { SectionHeader };
export type { SectionHeaderProps };
