"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getPhoneTel, getWhatsAppUrl } from "@/lib/business-utils";
import { LinkButton } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { MessageCircle, Phone } from "lucide-react";

export function Hero() {
  const business = useBusiness();

  return (
    <section className="relative min-h-[85vh] overflow-hidden">
      <div className="absolute inset-0">
        <PlaceholderImage
          src={business.images.hero}
          alt={business.brand.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-slate-900/60" />
      </div>

      <div className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-4 py-24 md:px-8">
        <FadeIn>
          <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1 text-sm font-semibold text-white">
            {business.hero.badge}
          </span>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange-200">
            {business.brand.tagline}
          </p>
          <h1 className="max-w-2xl font-heading text-4xl font-bold leading-tight text-white drop-shadow-lg md:text-6xl">
            {business.hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">
            {business.hero.subheadline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <LinkButton href={getWhatsAppUrl(business)} variant="whatsapp" external>
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </LinkButton>
            <LinkButton
              href={getPhoneTel(business)}
              variant="outline"
              className="border-2 border-white bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-primary"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </LinkButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
