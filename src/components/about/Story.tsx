"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/motion";

/* ── Milestone data ── */

const milestones = [
  {
    year: "2013",
    title: "The Idea Is Born",
    description:
      "Born at Harvard Business School as an independent research project by Shveta Raina — driven by a vision to make India's graduates truly work-ready.",
  },
  {
    year: "2014",
    title: "First Cohort Launches",
    description:
      "Launched our first cohort, training 50 students for the corporate world using Harvard-style case study methodology and mentorship.",
  },
  {
    year: "2016",
    title: "Recognised & Backed",
    description:
      "Selected by Village Capital and the Michael & Susan Dell Foundation, validating Talerang's model as a scalable solution for India's employability gap.",
  },
  {
    year: "2018",
    title: "Scaling Nationwide",
    description:
      "Crossed 100+ college partnerships and 200+ corporate partners — establishing Talerang as a trusted bridge between academia and industry.",
  },
  {
    year: "2023",
    title: "500K+ Lives Impacted",
    description:
      "Reached 500,000+ direct learners across India, with a 99% placement rate and recognition as the country's leading work-readiness platform.",
  },
];

/* ── Single milestone ── */

function Milestone({
  year,
  title,
  description,
  isLast,
}: {
  year: string;
  title: string;
  description: string;
  isLast: boolean;
}) {
  return (
    <motion.div variants={staggerItem} className="relative flex gap-6">
      {/* Left column — line + dot */}
      <div className="flex flex-col items-center">
        {/* Dot */}
        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-amber bg-white shadow-md shadow-amber/20">
          <div className="h-2.5 w-2.5 rounded-full bg-amber" />
        </div>

        {/* Connecting line */}
        {!isLast && (
          <div className="w-0.5 flex-1 bg-gradient-to-b from-amber/60 to-amber/20" />
        )}
      </div>

      {/* Right column — content */}
      <div className={`pb-12 ${isLast ? "pb-0" : ""}`}>
        {/* Year badge */}
        <span className="inline-flex items-center rounded-full bg-amber/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-dark">
          {year}
        </span>

        <h3 className="mt-3 font-heading text-xl font-semibold text-charcoal sm:text-2xl">
          {title}
        </h3>

        <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate sm:text-base">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

/* ── Story section ── */

export default function Story() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        {/* Section heading */}
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-14 text-center"
        >
          <motion.span
            variants={staggerItem}
            className="mb-4 inline-block rounded-full bg-amber/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-dark"
          >
            Our Journey
          </motion.span>

          <motion.h2
            variants={staggerItem}
            className="font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
          >
            From Research Project to{" "}
            <span className="text-gradient-amber">National Impact</span>
          </motion.h2>

          <motion.div
            variants={staggerItem}
            className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-amber"
          />
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={staggerContainer(0.15, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="ml-2 sm:ml-8"
        >
          {milestones.map((milestone, idx) => (
            <Milestone
              key={milestone.year}
              year={milestone.year}
              title={milestone.title}
              description={milestone.description}
              isLast={idx === milestones.length - 1}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
