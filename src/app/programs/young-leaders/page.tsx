"use client";

import { motion } from "framer-motion";
import {
  User,
  Users,
  Briefcase,
  Zap,
  Lightbulb,
} from "lucide-react";

import ProgramHero from "@/components/programs/ProgramHero";
import ProgramStages from "@/components/programs/ProgramStages";
import ProgramCTA from "@/components/programs/ProgramCTA";
import { youngLeadersPillars } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";

/* ── Curriculum cards ── */

const curriculum = [
  {
    icon: User,
    title: "Personal Leadership",
    description:
      "Build self-awareness, emotional intelligence, and a personal brand that sets you apart.",
  },
  {
    icon: Users,
    title: "Team & Client Leadership",
    description:
      "Learn to lead diverse teams, manage stakeholders, and deliver client-ready results.",
  },
  {
    icon: Briefcase,
    title: "Business Toolkit",
    description:
      "Master financial literacy, strategic thinking, and business communication essentials.",
  },
  {
    icon: Zap,
    title: "Work Effectiveness",
    description:
      "Develop time management, prioritisation, and productivity systems used by top performers.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Tackle real-world business challenges using structured frameworks and Harvard case studies.",
  },
];

/* ── Page ── */

export default function YoungLeadersPage() {
  return (
    <main>
      {/* 1 — Hero */}
      <ProgramHero
        title="Young Leaders Academy"
        tagline="Earn While You Learn"
        audience="Graduates"
        description="A post-graduate certificate program placing you at top companies on weekdays while building leadership skills with Harvard case studies on weekends — the fastest route from graduation to a thriving career."
        color="teal"
      />

      {/* 2 — Overview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left — Description */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                What is Young Leaders Academy?
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate sm:text-lg">
                The Young Leaders Academy is designed for recent graduates who
                want more than just a first job — they want a head start. During
                the week, you work full-time at one of Talerang&apos;s 350+
                corporate partners, gaining real professional experience and
                earning from day one.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate sm:text-lg">
                On weekends, you attend Harvard-style leadership sessions
                covering personal leadership, business acumen, and
                problem-solving — building the skills that accelerate your career
                trajectory far beyond your peers.
              </p>
            </motion.div>

            {/* Right — Stats card */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="rounded-2xl border border-border bg-snow p-8 card-shadow"
            >
              <h3 className="mb-6 text-lg font-semibold text-navy">
                Program Highlights
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "350+", label: "Partner companies" },
                  { value: "4–12", label: "Months duration" },
                  { value: "5", label: "Leadership modules" },
                  { value: "100%", label: "Earn while you learn" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-heading text-3xl font-bold text-teal">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-slate">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3 — Program Stages */}
      <ProgramStages stages={youngLeadersPillars} color="teal" />

      {/* 4 — Curriculum */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center"
          >
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Weekend Curriculum
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate sm:text-lg">
              Five pillars of leadership development delivered through
              Harvard case studies, workshops, and real-world simulations.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {curriculum.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className="rounded-2xl border border-border bg-white p-8 card-shadow transition-shadow hover:card-shadow-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10">
                  <item.icon className="h-6 w-6 text-teal" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5 — CTA */}
      <ProgramCTA
        title="Start Your Leadership Journey"
        subtitle="Next intake opening soon — apply now"
      />
    </main>
  );
}
