"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { Star } from "lucide-react";

export function ReviewsHighlight() {
  const business = useBusiness();

  return (
    <Section className="bg-cream">
      <FadeIn>
        <div className="mx-auto max-w-2xl rounded-3xl border border-primary/10 bg-white p-10 text-center">
          <SectionHeading
            title="What Customers Say"
            subtitle="Trusted by Kilkenny drivers"
            className="mb-6"
          />
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-8 w-8 ${i < Math.floor(business.rating) ? "fill-accent text-accent" : "text-primary/20"}`}
              />
            ))}
          </div>
          <p className="mt-4 font-heading text-5xl font-bold text-primary">{business.rating}</p>
          <p className="mt-2 text-muted">Based on {business.reviewCount} reviews</p>
          <p className="mt-6 text-sm italic leading-relaxed text-muted">
            &ldquo;{business.reviewsQuote}&rdquo;
          </p>
        </div>
      </FadeIn>
    </Section>
  );
}
