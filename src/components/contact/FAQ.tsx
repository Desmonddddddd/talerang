"use client";

import { motion } from "framer-motion";
import { fadeInUp, viewportOnce } from "@/lib/motion";
import { faqs } from "@/lib/constants";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";

function FAQ() {
  return (
    <section className="bg-snow py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <SectionHeader
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about Talerang and our programs."
        />

        {/* Accordion */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12"
        >
          <Accordion items={faqs} />
        </motion.div>
      </div>
    </section>
  );
}

export { FAQ };
