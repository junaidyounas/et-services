"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getIcon } from "@/lib/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/motion/FadeIn";

type Props = {
  showHeading?: boolean;
  limit?: number;
};

export function Services({ showHeading = true, limit }: Props) {
  const business = useBusiness();
  const services = limit ? business.services.slice(0, limit) : business.services;

  return (
    <Section className="bg-cream">
      {showHeading && (
        <SectionHeading
          title="Our Services"
          subtitle="Professional car repairs for every make and model in Kilkenny"
        />
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = getIcon(service.icon);
          return (
            <FadeIn key={service.id} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="relative h-48 overflow-hidden">
                  <PlaceholderImage
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="font-heading text-xl font-semibold text-primary">
                      {service.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-muted">{service.description}</p>
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
