"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function FAQ() {
  const business = useBusiness();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section className="bg-white">
      <SectionHeading title="Frequently Asked Questions" />
      <div className="mx-auto max-w-3xl space-y-3">
        {business.faq.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <FadeIn key={item.question} delay={i * 0.05}>
              <div className="overflow-hidden rounded-xl border border-primary/10 bg-cream">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-semibold text-primary"
                >
                  {item.question}
                  <ChevronDown
                    className={cn("h-5 w-5 shrink-0 transition-transform", isOpen && "rotate-180")}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-primary/10 px-5 py-4 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </div>
                )}
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
