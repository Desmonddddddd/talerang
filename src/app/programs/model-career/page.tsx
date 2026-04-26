"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ClipboardList,
  Swords,
  Award,
  TrendingUp,
  Megaphone,
  Box,
  Users,
  Settings,
  CheckCircle,
} from "lucide-react";

import ProgramHero from "@/components/programs/ProgramHero";
import ProgramCTA from "@/components/programs/ProgramCTA";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";

/* ── How it works steps ── */

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Register",
    description:
      "Sign up your school or individual team. Each team of 4–5 students picks a committee to compete in.",
  },
  {
    number: "02",
    icon: Swords,
    title: "Compete in Committees",
    description:
      "Solve real Harvard-style business case studies in Finance, Marketing, Product, People, or Operations.",
  },
  {
    number: "03",
    icon: Award,
    title: "Win Certification",
    description:
      "Top performers receive certificates, awards, and recognition from industry-expert judges.",
  },
];

/* ── Committees ── */

const committees = [
  {
    icon: TrendingUp,
    title: "Finance",
    description:
      "Analyse balance sheets, model scenarios, and make investment decisions under pressure.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    description:
      "Craft go-to-market strategies, positioning plans, and consumer-insight campaigns.",
  },
  {
    icon: Box,
    title: "Product",
    description:
      "Design product roadmaps, prioritise features, and pitch to a simulated leadership team.",
  },
  {
    icon: Users,
    title: "People",
    description:
      "Tackle HR challenges — talent retention, culture design, and organisational restructuring.",
  },
  {
    icon: Settings,
    title: "Operations",
    description:
      "Optimise supply chains, manage logistics, and solve operational bottlenecks in real time.",
  },
];

/* ── Case studies ── */

const caseStudies = [
  {
    title: "JetBlue's COVID Recovery",
    description:
      "Navigate an airline through a pandemic — balancing cost cuts, safety protocols, and customer trust.",
  },
  {
    title: "Starbucks Culture & Ops",
    description:
      "Redesign store operations and employee experience to maintain the Starbucks brand promise at scale.",
  },
  {
    title: "Coca-Cola vs Pepsi",
    description:
      "Develop competitive strategy in the cola wars — pricing, distribution, and brand positioning.",
  },
  {
    title: "Digital Subscription Strategy",
    description:
      "Build a subscription model for a media company transitioning from print to digital-first.",
  },
];

/* ── Page ── */

export default function ModelCareerPage() {
  return (
    <main>
      {/* 1 — Hero */}
      <ProgramHero
        title="Model Career Competition"
        tagline="Boardroom Simulation for Future Leaders"
        audience="Grades 7–12"
        description="A 2-day Harvard-style case study competition where students solve real business challenges in a corporate boardroom simulation — judged by industry experts and designed to spark the CEO in every student."
        color="navy"
      />

      {/* 2 — How It Works */}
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
              How It Works
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate sm:text-lg">
              Three simple steps from registration to recognition.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.15, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid gap-8 md:grid-cols-3"
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                variants={staggerItem}
                className="relative rounded-2xl border border-border bg-snow p-8 text-center card-shadow"
              >
                <span className="font-heading text-5xl font-bold text-navy/10">
                  {step.number}
                </span>
                <div className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-xl bg-navy/5">
                  <step.icon className="h-7 w-7 text-navy" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {step.description}
                </p>

                {/* Connector arrow (skip last) */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-navy/20 md:block">
                    <svg
                      width="24"
                      height="24"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 12h14m0 0-6-6m6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3 — Committees */}
      <section className="bg-snow py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center"
          >
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Competition Committees
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate sm:text-lg">
              Choose your boardroom — each committee simulates a critical
              function of a real corporation.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {committees.map((c) => (
              <motion.div
                key={c.title}
                variants={staggerItem}
                className="rounded-2xl border border-border bg-white p-8 card-shadow transition-shadow hover:card-shadow-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5">
                  <c.icon className="h-6 w-6 text-navy" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {c.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4 — Case Studies */}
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
              Real-World Case Studies
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate sm:text-lg">
              Participants tackle the same business dilemmas faced by
              Fortune 500 leaders.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid gap-6 sm:grid-cols-2"
          >
            {caseStudies.map((cs) => (
              <motion.div
                key={cs.title}
                variants={staggerItem}
                className="rounded-2xl border border-border bg-snow p-8 card-shadow"
              >
                <h3 className="text-lg font-semibold text-navy">{cs.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {cs.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5 — Pricing */}
      <section className="bg-snow py-20 sm:py-24">
        <div className="mx-auto max-w-xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="rounded-2xl border border-border bg-white p-10 text-center card-shadow"
          >
            <p className="text-sm font-medium uppercase tracking-wider text-slate">
              Competition Fee
            </p>
            <p className="mt-3 font-heading text-5xl font-bold text-navy">
              ₹10,000
            </p>
            <p className="mt-1 text-sm text-slate">per participant</p>

            <ul className="mx-auto mt-8 max-w-xs space-y-3 text-left">
              {[
                "2-day weekend competition",
                "Expert industry judging panel",
                "Certificate of participation & awards",
                "Harvard-style case study materials",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-charcoal"
                >
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="mt-8 inline-flex h-13 items-center justify-center rounded-full bg-gradient-amber px-8 text-base font-semibold text-white shadow-lg shadow-amber/25 transition-all duration-200 hover:shadow-xl hover:shadow-amber/30 hover:brightness-110"
            >
              Register Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 6 — CTA */}
      <ProgramCTA
        title="Ready for the Challenge?"
        subtitle="Next competition dates coming soon"
      />
    </main>
  );
}
