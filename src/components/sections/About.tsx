"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/motion/FadeIn";
import Link from "next/link";

export function AboutPreview() {
  const business = useBusiness();

  return (
    <Section className="bg-cream">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <FadeIn>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <PlaceholderImage
              src={business.images.about}
              alt={business.about.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <SectionHeading title="About Us" centered={false} className="mb-6" />
          <h3 className="font-heading text-2xl font-semibold text-primary md:text-3xl">
            {business.about.title}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{business.about.paragraphs[0]}</p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-accent"
          >
            Learn More →
          </Link>
        </FadeIn>
      </div>
    </Section>
  );
}

export function AboutContent() {
  const business = useBusiness();

  return (
    <Section className="bg-cream">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl font-semibold text-primary md:text-4xl">
            {business.about.title}
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            {business.about.paragraphs.map((para) => (
              <p key={para.slice(0, 40)}>{para}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <PlaceholderImage
            src={business.images.about}
            alt={business.about.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
