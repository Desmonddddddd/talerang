"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const contentVariants: Variants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.3, ease: EASE },
      opacity: { duration: 0.2 },
    },
  },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.3, ease: EASE },
      opacity: { duration: 0.2, delay: 0.1 },
    },
  },
};

const chevronVariants: Variants = {
  collapsed: { rotate: 0 },
  expanded: { rotate: 180 },
};

function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback(
    (index: number) => {
      setOpenIndex((prev) => (prev === index ? null : index));
    },
    []
  );

  return (
    <div className={cn("w-full divide-y divide-border", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={index} className="py-1">
            {/* Question button */}
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              className={cn(
                "flex w-full items-center justify-between gap-4 py-4 text-left",
                "font-medium text-charcoal",
                "transition-colors duration-200 hover:text-navy",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 rounded-lg",
                "cursor-pointer"
              )}
            >
              <span className="text-base sm:text-lg">{item.question}</span>
              <motion.span
                variants={chevronVariants}
                animate={isOpen ? "expanded" : "collapsed"}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="shrink-0 text-slate"
              >
                <ChevronDown size={20} />
              </motion.span>
            </button>

            {/* Answer panel */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key={`content-${index}`}
                  variants={contentVariants}
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  className="overflow-hidden"
                >
                  <div className="pb-5 pr-8">
                    <p className="text-slate text-sm leading-relaxed max-w-prose">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export { Accordion };
export type { AccordionProps, AccordionItem };
