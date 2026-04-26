"use client";

import { motion } from "framer-motion";
import {
  fadeInUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";
import { Users, Building2, CheckCircle, type LucideIcon } from "lucide-react";

interface MissionStat {
  value: string;
  label: string;
  icon: LucideIcon;
}

const stats: MissionStat[] = [
  { value: "500K+", label: "Direct Learners", icon: Users },
  { value: "400+", label: "Corporate Partners", icon: Building2 },
  { value: "99%", label: "Placement Rate", icon: CheckCircle },
];

export function MissionSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — Mission text */}
          <motion.div
            variants={staggerContainer(0.12, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.span
              variants={slideInLeft}
              className="mb-4 inline-block rounded-full bg-amber/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-dark"
            >
              Our Mission
            </motion.span>

            <motion.h2
              variants={slideInLeft}
              className="font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl"
            >
              Building a{" "}
              <span className="text-gradient-amber">Work-Ready</span> India
            </motion.h2>

            <motion.div
              variants={slideInLeft}
              className="mt-5 h-1 w-16 rounded-full bg-gradient-amber"
            />

            <motion.p
              variants={fadeInUp}
              className="mt-6 text-base leading-relaxed text-slate sm:text-lg"
            >
              India produces over 10 million graduates every year — yet studies
              show that less than half are considered employable by industry
              standards. The gap between what colleges teach and what companies
              need remains one of the country&apos;s most pressing challenges.
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="mt-4 text-base leading-relaxed text-slate sm:text-lg"
            >
              Talerang exists to close that gap. Through Harvard-style case
              studies, hands-on internships at 400+ partner companies, and
              personal mentorship from industry leaders, we transform
              academically bright students into confident, work-ready
              professionals.
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="mt-4 text-base leading-relaxed text-slate sm:text-lg"
            >
              Our goal is simple: ensure every graduate who passes through our
              programs is fully prepared to thrive — not just survive — in the
              professional world.
            </motion.p>
          </motion.div>

          {/* Right — Stats card */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative"
          >
            <div className="rounded-2xl border border-border bg-snow p-8 card-shadow sm:p-10">
              <h3 className="font-heading text-lg font-semibold text-charcoal">
                Our Impact at a Glance
              </h3>
              <div className="mt-1 h-0.5 w-10 rounded-full bg-gradient-amber" />

              <motion.div
                variants={staggerContainer(0.12, 0.3)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mt-8 space-y-6"
              >
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      variants={staggerItem}
                      className="flex items-center gap-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber/10">
                        <Icon className="h-5 w-5 text-amber" />
                      </div>
                      <div>
                        <p className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                          {stat.value}
                        </p>
                        <p className="text-sm text-slate">{stat.label}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* Decorative dot */}
            <div
              aria-hidden="true"
              className="absolute -top-3 -right-3 h-6 w-6 rounded-full bg-amber/20"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-4 w-4 rounded-full bg-teal/20"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
