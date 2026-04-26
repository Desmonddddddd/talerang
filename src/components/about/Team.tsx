"use client";

import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import { team } from "@/lib/constants";
import {
  staggerContainer,
  staggerItem,
  fadeInUp,
  viewportOnce,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

/* ── Team member card ── */

function TeamCard({
  member,
  isFounder,
}: {
  member: (typeof team)[number];
  isFounder: boolean;
}) {
  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white p-6 card-shadow transition-all duration-300 hover:-translate-y-1 hover:card-shadow-hover sm:p-8",
        isFounder && "col-span-1 sm:col-span-2 lg:col-span-2"
      )}
    >
      {/* Founder accent stripe */}
      {isFounder && (
        <div className="absolute top-0 left-0 h-1 w-full bg-gradient-amber" />
      )}

      <div
        className={cn(
          "flex flex-col items-center text-center",
          isFounder && "sm:flex-row sm:items-start sm:text-left sm:gap-6"
        )}
      >
        {/* Avatar with initials */}
        <div
          className={cn(
            "relative mb-4 flex shrink-0 items-center justify-center rounded-full",
            isFounder
              ? "h-24 w-24 sm:mb-0 sm:h-28 sm:w-28 bg-gradient-amber"
              : "h-20 w-20 bg-navy-light"
          )}
        >
          <span
            className={cn(
              "font-heading font-bold text-white select-none",
              isFounder ? "text-2xl sm:text-3xl" : "text-lg"
            )}
          >
            {member.name.split(" ").map(n => n[0]).join("")}
          </span>

          {/* Founder crown badge */}
          {isFounder && (
            <div className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-navy">
              <Crown className="h-3.5 w-3.5 text-amber" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1">
          <h3
            className={cn(
              "font-heading font-semibold text-charcoal",
              isFounder ? "text-xl sm:text-2xl" : "text-lg"
            )}
          >
            {member.name}
          </h3>

          <p
            className={cn(
              "mt-1 font-medium text-amber",
              isFounder ? "text-sm sm:text-base" : "text-sm"
            )}
          >
            {member.role}
          </p>

          <p
            className={cn(
              "mt-3 leading-relaxed text-slate",
              isFounder ? "text-sm sm:text-base" : "text-sm"
            )}
          >
            {member.bio}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Team section ── */

export default function Team() {
  const founder = team[0];
  const rest = team.slice(1);

  return (
    <section className="bg-snow py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section heading */}
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <motion.span
            variants={fadeInUp}
            className="mb-4 inline-block rounded-full bg-amber/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-dark"
          >
            Our People
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
          >
            The Team Behind{" "}
            <span className="text-gradient-amber">Talerang</span>
          </motion.h2>

          <motion.div
            variants={fadeInUp}
            className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-amber"
          />

          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg"
          >
            A passionate group of educators, operators, and changemakers
            committed to building a work-ready India.
          </motion.p>
        </motion.div>

        {/* Team grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Founder — featured card (spans 2 cols on lg) */}
          <TeamCard member={founder} isFounder />

          {/* Rest of team */}
          {rest.map((member) => (
            <TeamCard key={member.name} member={member} isFounder={false} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
