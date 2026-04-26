"use client";

import { motion } from "framer-motion";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";
import { Target, Heart, Lightbulb, TrendingUp, type LucideIcon } from "lucide-react";

interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const values: Value[] = [
  {
    icon: Target,
    title: "Excellence",
    description:
      "We hold ourselves to the highest standards — from our Harvard-style curriculum to the companies we partner with. Every detail is designed to create exceptional outcomes.",
    color: "bg-amber/10 text-amber",
  },
  {
    icon: Heart,
    title: "Mentorship",
    description:
      "We believe in the transformative power of human connection. Every student is paired with an industry mentor who guides, challenges, and champions their growth.",
    color: "bg-teal/10 text-teal",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "From live simulations to proprietary assessments, we constantly reimagine how work-readiness is taught — blending the best of academia and real-world practice.",
    color: "bg-amber/10 text-amber-dark",
  },
  {
    icon: TrendingUp,
    title: "Impact",
    description:
      "Impact isn't a buzzword — it's our metric. We measure success by the 53% improvement in work-readiness scores and the 99% placement rate of our graduates.",
    color: "bg-teal/10 text-teal-dark",
  },
];

function ValueCard({ value }: { value: Value }) {
  const Icon = value.icon;
  const [bgClass, textClass] = value.color.split(" ");

  return (
    <motion.div
      variants={staggerItem}
      className="group rounded-2xl bg-white p-6 card-shadow transition-all duration-300 hover:-translate-y-1 hover:card-shadow-hover sm:p-8"
    >
      {/* Icon */}
      <div
        className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${bgClass} transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon className={`h-7 w-7 ${textClass}`} />
      </div>

      {/* Title */}
      <h3 className="font-heading text-xl font-semibold text-charcoal">
        {value.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
        {value.description}
      </p>
    </motion.div>
  );
}

export function ValuesSection() {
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
            What We Stand For
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
          >
            Our Core{" "}
            <span className="text-gradient-amber">Values</span>
          </motion.h2>

          <motion.div
            variants={fadeInUp}
            className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-amber"
          />
        </motion.div>

        {/* Values grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {values.map((value) => (
            <ValueCard key={value.title} value={value} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
