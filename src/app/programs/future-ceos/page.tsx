"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Quote } from "lucide-react";

import ProgramHero from "@/components/programs/ProgramHero";
import ProgramStages from "@/components/programs/ProgramStages";
import ProgramCTA from "@/components/programs/ProgramCTA";
import { futureCEOStages, testimonials } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";

/* ── Skill track labels ── */

const skillTracks = [
  "Social Media",
  "Coding",
  "Data Analytics",
  "Design",
  "Research",
  "Content Writing",
  "Marketing",
  "Finance",
  "HR",
  "Operations",
  "Sales",
  "Product",
  "Business Dev",
  "Consulting",
];

/* ── Curated testimonials ── */

const selectedTestimonials = testimonials.filter(
  (t) =>
    t.name === "Meghna S." ||
    t.name === "Saloni Vichare" ||
    t.name === "Sambuddha Bhattacharya"
);

/* ── Page ── */

export default function FutureCEOsPage() {
  return (
    <main>
      {/* 1 — Hero */}
      <ProgramHero
        title="Future CEOs Program"
        tagline="From Campus to Boardroom"
        audience="College Students"
        description="Our flagship 6-month work-readiness program combining Harvard-style training, real internships with 350+ corporate partners, and lifelong mentorship — transforming ambitious college students into industry-ready professionals."
        color="amber"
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
                What is Future CEOs?
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate sm:text-lg">
                Future CEOs is Talerang&apos;s flagship 6-month program designed
                to bridge the gap between college education and corporate
                readiness. Over the first four months, students undergo intensive
                training through Harvard Business School case studies, live
                simulations, industry mentor interactions, and competency-based
                development — building both hard and soft skills that employers
                actually look for.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate sm:text-lg">
                In months five and six, students are placed in real internships
                across 14 skill tracks at leading companies. The program
                culminates with lifelong access to Talerang&apos;s alumni
                network, follow-on training, career fairs, and full-time job
                opportunities — ensuring every graduate is truly work-ready.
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
                Program at a Glance
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "15,000+", label: "Applications per cohort" },
                  { value: "350+", label: "Corporate partners" },
                  { value: "100%", label: "Placement rate" },
                  { value: "90%+", label: "Student satisfaction" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-heading text-3xl font-bold text-amber">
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
      <ProgramStages stages={futureCEOStages} color="amber" />

      {/* 4 — Skill Tracks */}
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
              14 Skill Tracks
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate sm:text-lg">
              Choose the career path that excites you — each track comes with
              specialised training and a matched internship placement.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.04, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3"
          >
            {skillTracks.map((track) => (
              <motion.span
                key={track}
                variants={staggerItem}
                className="rounded-full bg-navy/5 px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-navy/10"
              >
                {track}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5 — Testimonials */}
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
              What Our Alumni Say
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.15, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid gap-8 md:grid-cols-3"
          >
            {selectedTestimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={staggerItem}
                className="relative rounded-2xl border border-border bg-snow p-8 card-shadow"
              >
                <Quote className="mb-4 h-8 w-8 text-amber/30" />
                <p className="text-base leading-relaxed text-charcoal/80">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-sm text-slate">
                    {t.role}, {t.company}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6 — CTA */}
      <ProgramCTA
        title="Ready to Launch Your Career?"
        subtitle="Applications are open — join the next cohort of Future CEOs"
      />
    </main>
  );
}
