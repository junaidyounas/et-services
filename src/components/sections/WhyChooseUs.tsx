"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getIcon } from "@/lib/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";

export function WhyChooseUs() {
  const business = useBusiness();

  return (
    <Section className="bg-white">
      <SectionHeading
        title="Why Choose Us"
        subtitle="The personal service and honest repairs Kilkenny drivers trust"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {business.whyChooseUs.map((item, i) => {
          const Icon = getIcon(item.icon);
          return (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div className="rounded-2xl border border-primary/10 bg-cream p-6 shadow-sm">
                <Icon className="mb-4 h-8 w-8 text-accent" />
                <h3 className="font-heading text-lg font-semibold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
