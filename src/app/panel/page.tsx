"use client";

import { motion } from "framer-motion";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";
import { panelCategories } from "@/lib/constants";
import type { PanelMember } from "@/lib/constants";
import { cn } from "@/lib/utils";

/* ── Color map for category accents ── */

const colorMap = {
  navy: {
    badge: "bg-navy/10 text-navy",
    avatar: "bg-navy-light",
    avatarText: "text-white",
    divider: "bg-navy",
    ring: "ring-navy/10",
  },
  amber: {
    badge: "bg-amber/10 text-amber-dark",
    avatar: "bg-gradient-amber",
    avatarText: "text-white",
    divider: "bg-amber",
    ring: "ring-amber/10",
  },
  teal: {
    badge: "bg-teal/10 text-teal-dark",
    avatar: "bg-teal",
    avatarText: "text-white",
    divider: "bg-teal",
    ring: "ring-teal/10",
  },
  slate: {
    badge: "bg-slate/10 text-charcoal",
    avatar: "bg-charcoal",
    avatarText: "text-white",
    divider: "bg-charcoal",
    ring: "ring-charcoal/10",
  },
};

/* ── Page ── */

export default function PanelPage() {
  return (
    <main>
      {/* ── 1 · Hero ── */}
      <section className="relative overflow-hidden bg-gradient-navy pt-32 pb-20 md:pt-40 md:pb-24">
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
            Our People
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white md:text-5xl lg:text-6xl"
          >
            Our{" "}
            <span className="text-gradient-amber">Panel</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg"
          >
            The leaders, alumni, experts, and student champions who power the
            Talerang ecosystem.
          </motion.p>
        </motion.div>
      </section>

      {/* ── 2 · Panel Categories ── */}
      {panelCategories.map((category, catIdx) => {
        const colors = colorMap[category.color];
        const isEven = catIdx % 2 === 0;

        return (
          <section
            key={category.title}
            className={cn(
              "py-16 sm:py-24",
              isEven ? "bg-white" : "bg-snow"
            )}
          >
            <div className="mx-auto max-w-6xl px-6">
              {/* Category header */}
              <motion.div
                variants={staggerContainer(0.1, 0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mb-12 text-center"
              >
                <motion.span
                  variants={fadeInUp}
                  className={cn(
                    "mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest",
                    colors.badge
                  )}
                >
                  {category.title}
                </motion.span>

                <motion.h2
                  variants={fadeInUp}
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-charcoal md:text-4xl"
                >
                  {category.title}
                </motion.h2>

                <motion.div
                  variants={fadeInUp}
                  className={cn(
                    "mx-auto mt-4 h-1 w-16 rounded-full",
                    colors.divider
                  )}
                />

                <motion.p
                  variants={fadeInUp}
                  className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate sm:text-base"
                >
                  {category.description}
                </motion.p>
              </motion.div>

              {/* Members grid */}
              <motion.div
                variants={staggerContainer(0.04, 0.15)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
              >
                {category.members.map((member) => (
                  <MemberCard
                    key={member.name}
                    member={member}
                    colors={colors}
                  />
                ))}
              </motion.div>
            </div>
          </section>
        );
      })}
    </main>
  );
}

/* ── Member Card (compact: initials + name + designation) ── */

function MemberCard({
  member,
  colors,
}: {
  member: PanelMember;
  colors: (typeof colorMap)[keyof typeof colorMap];
}) {
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <motion.div
      variants={staggerItem}
      className="flex flex-col items-center rounded-2xl border border-border bg-white p-5 text-center card-shadow transition-all duration-200 hover:-translate-y-0.5 hover:card-shadow-hover"
    >
      {/* Initials avatar */}
      <div
        className={cn(
          "mb-3 flex h-14 w-14 items-center justify-center rounded-full ring-4",
          colors.avatar,
          colors.ring
        )}
      >
        <span
          className={cn(
            "font-[family-name:var(--font-heading)] text-lg font-bold select-none",
            colors.avatarText
          )}
        >
          {initials}
        </span>
      </div>

      {/* Name */}
      <h3 className="text-sm font-semibold text-charcoal leading-snug">
        {member.name}
      </h3>

      {/* Designation */}
      <p className="mt-1 text-xs leading-snug text-slate">
        {member.designation}
      </p>
    </motion.div>
  );
}
