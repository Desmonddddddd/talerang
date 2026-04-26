"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  MessageCircle,
  Brain,
  Clock,
  Compass,
  GraduationCap,
  Shield,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import ProgramHero from "@/components/programs/ProgramHero";
import ProgramCTA from "@/components/programs/ProgramCTA";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";

/* ── What you'll learn ── */

const learningCards = [
  {
    icon: MessageCircle,
    title: "Communication Skills",
    description:
      "Speak confidently, write clearly, and present ideas that captivate any audience.",
  },
  {
    icon: Brain,
    title: "Critical Thinking",
    description:
      "Analyse problems from multiple angles and build structured, evidence-based arguments.",
  },
  {
    icon: Clock,
    title: "Time Management",
    description:
      "Master prioritisation, goal-setting, and productivity habits that last a lifetime.",
  },
  {
    icon: Compass,
    title: "Career Exploration",
    description:
      "Discover your strengths, explore career paths, and build an early professional identity.",
  },
  {
    icon: GraduationCap,
    title: "College Readiness",
    description:
      "Prepare for applications, interviews, and the transition from school to higher education.",
  },
  {
    icon: Shield,
    title: "Leadership Basics",
    description:
      "Learn to lead teams, resolve conflicts, and take initiative in group settings.",
  },
];

/* ── Page ── */

export default function AllroundersPage() {
  return (
    <main>
      {/* 1 — Hero */}
      <ProgramHero
        title="Allrounders"
        tagline="School to College, Seamlessly"
        audience="Grades 7–12"
        description="A year-long holistic development program preparing students for the transition from school to college with essential life and career skills that classrooms don't teach."
        color="amber"
      />

      {/* 2 — Overview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mx-auto max-w-3xl"
          >
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              What is Allrounders?
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate sm:text-lg">
              Allrounders is Talerang&apos;s year-long program designed for
              school students in grades 7–12 who want more than academics.
              Through a combination of live workshops, self-paced modules, and
              mentorship, students build the communication, critical thinking,
              and leadership skills that top colleges and future employers value
              most.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate sm:text-lg">
              The program goes beyond test prep — it shapes well-rounded
              individuals who can articulate their ideas, manage their time, and
              navigate the challenges of growing up in a competitive world.
              Students also gain access to Talerang&apos;s app for continuous
              learning and tracking.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate sm:text-lg">
              Whether your child is exploring career options or preparing for
              college applications, Allrounders gives them a genuine edge — the
              kind that comes from confidence, clarity, and real-world skills.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "Year-long structured development with live sessions",
                "App-based learning for anytime, anywhere access",
                "Personalised mentorship and progress tracking",
                "Certificate of completion recognised by partner institutions",
                "Exposure to real-world case studies and simulations",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-charcoal sm:text-base"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3 — What You'll Learn */}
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
              What You&apos;ll Learn
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate sm:text-lg">
              Six core skill areas that shape confident, capable, and
              future-ready young adults.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {learningCards.map((card) => (
              <motion.div
                key={card.title}
                variants={staggerItem}
                className="rounded-2xl border border-border bg-white p-8 card-shadow transition-shadow hover:card-shadow-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber/10">
                  <card.icon className="h-6 w-6 text-amber" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4 — Pricing */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="rounded-2xl border border-border bg-snow p-10 text-center card-shadow"
          >
            <p className="text-sm font-medium uppercase tracking-wider text-slate">
              Annual Program Fee
            </p>
            <p className="mt-3 font-heading text-5xl font-bold text-navy">
              ₹88,500
              <span className="text-lg font-normal text-slate">/year</span>
            </p>

            <ul className="mx-auto mt-8 max-w-xs space-y-3 text-left">
              {[
                "Full year of live workshops & modules",
                "Flexible instalment payment options",
                "Talerang app access for self-paced learning",
                "Certificate of completion",
                "Personalised mentorship & progress reports",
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

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex h-13 items-center justify-center rounded-full bg-gradient-amber px-8 text-base font-semibold text-white shadow-lg shadow-amber/25 transition-all duration-200 hover:shadow-xl hover:shadow-amber/30 hover:brightness-110"
              >
                Apply Now
              </Link>
              <Link
                href="/contact"
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border px-8 text-base font-semibold text-navy transition-colors hover:bg-navy/5"
              >
                Download Brochure
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5 — CTA */}
      <ProgramCTA
        title="Set Your Child Up for Success"
        subtitle="Give them the skills that school doesn't teach"
      />
    </main>
  );
}
