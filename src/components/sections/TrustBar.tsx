"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getIcon } from "@/lib/icons";
import { FadeIn } from "@/components/motion/FadeIn";

export function TrustBar() {
  const business = useBusiness();

  return (
    <section className="border-b border-primary/10 bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-4 md:gap-12 md:px-8">
        {business.trustBadges.map((badge, i) => {
          const Icon = getIcon(badge.icon);
          return (
            <FadeIn key={badge.label} delay={i * 0.1}>
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <Icon className="h-5 w-5 text-accent" />
                <span>{badge.label}</span>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
