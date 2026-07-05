"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getWhatsAppUrl } from "@/lib/business-utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

type Props = {
  limit?: number;
  showViewAll?: boolean;
};

export function FeaturedServices({ limit, showViewAll = false }: Props) {
  const business = useBusiness();
  const items = limit
    ? business.featuredServices.slice(0, limit)
    : business.featuredServices;

  return (
    <Section className="bg-white">
      <SectionHeading
        title="Popular Services"
        subtitle="Book any of these services — call or WhatsApp to get started"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <FadeIn key={item.id} delay={i * 0.08}>
            <article className="overflow-hidden rounded-2xl border border-primary/10 bg-cream transition-shadow hover:shadow-md">
              <div className="relative h-44">
                <PlaceholderImage
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold text-primary">{item.name}</h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
                <a
                  href={getWhatsAppUrl(business, `Hi, I\'d like to enquire about: ${item.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#25D366] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire via WhatsApp
                </a>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
      {showViewAll && (
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90"
          >
            View All Services
          </Link>
        </div>
      )}
    </Section>
  );
}
