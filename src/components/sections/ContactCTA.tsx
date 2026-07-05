"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getPhoneTel, getWhatsAppUrl } from "@/lib/business-utils";
import { LinkButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { MapPin, MessageCircle, Phone } from "lucide-react";

export function ContactCTA() {
  const business = useBusiness();

  return (
    <Section className="bg-cream">
      <FadeIn>
        <div className="rounded-3xl border border-primary/15 bg-gradient-to-br from-primary to-slate-800 px-8 py-12 text-center text-white shadow-lg md:px-16 md:py-16">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Need a Mechanic in Kilkenny?</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">{business.brand.shortDescription}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <LinkButton href={getWhatsAppUrl(business)} variant="whatsapp" external>
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </LinkButton>
            <LinkButton
              href={getPhoneTel(business)}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </LinkButton>
            <LinkButton href={business.mapUrl} variant="secondary" external>
              <MapPin className="h-5 w-5" />
              View on Map
            </LinkButton>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
