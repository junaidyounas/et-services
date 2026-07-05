"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getFullAddress, getPhoneTel, getWhatsAppUrl } from "@/lib/business-utils";
import { Button, LinkButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

export function ContactForm() {
  const business = useBusiness();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [service, setService] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-primary/10 bg-white p-8 text-center">
        <p className="font-heading text-xl font-semibold text-primary">Message sent!</p>
        <p className="mt-2 text-sm text-muted">We will get back to you as soon as possible.</p>
        <LinkButton href={getWhatsAppUrl(business)} variant="whatsapp" className="mt-6" external>
          <MessageCircle className="h-5 w-5" />
          Or WhatsApp us directly
        </LinkButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-primary">Your Name</label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-primary/20 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div>
        <label htmlFor="service" className="mb-1 block text-sm font-medium text-primary">Service Needed</label>
        <input
          id="service"
          type="text"
          value={service}
          onChange={(e) => setService(e.target.value)}
          placeholder="e.g. Full service, brakes, diagnostics"
          className="w-full rounded-xl border border-primary/20 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-primary">Message</label>
        <textarea
          id="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-primary/20 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <Button type="submit" className="w-full">Send Message</Button>
    </form>
  );
}

export function ContactInfo() {
  const business = useBusiness();

  return (
    <Section className="bg-cream">
      <div className="grid gap-10 lg:grid-cols-2">
        <div><ContactForm /></div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <h3 className="font-heading text-lg font-semibold text-primary">Location</h3>
            <p className="mt-2 text-muted">{getFullAddress(business)}</p>
            <LinkButton href={business.mapUrl} variant="outline" className="mt-4" external>
              <MapPin className="h-4 w-4" />
              Get Directions
            </LinkButton>
          </div>
          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <h3 className="font-heading text-lg font-semibold text-primary">Phone</h3>
            <a
              href={getPhoneTel(business)}
              className="mt-2 flex items-center gap-2 text-lg font-semibold text-primary hover:text-accent"
            >
              <Phone className="h-5 w-5" />
              {business.phone}
            </a>
            <LinkButton href={getWhatsAppUrl(business)} variant="whatsapp" className="mt-4" external>
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </LinkButton>
          </div>
          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <h3 className="font-heading text-lg font-semibold text-primary">Opening Hours</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {business.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span>{h.days}</span>
                  <span className="font-medium text-foreground">{h.hours}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">{business.hoursNote}</p>
          </div>
        </div>
      </div>
      <div className="mt-10 overflow-hidden rounded-2xl border border-primary/10">
        <iframe
          src={business.mapEmbedUrl}
          title="Garage location map"
          className="h-80 w-full border-0"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </Section>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-gradient-to-br from-primary to-slate-800 px-4 py-16 text-center text-white md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-4 text-lg text-white/80">{subtitle}</p>
      </div>
    </section>
  );
}
