import type { BusinessConfig } from "./types/business";

export function getWhatsAppUrl(
  business: BusinessConfig,
  message?: string,
): string {
  const base = `https://wa.me/${business.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getPhoneTel(business: BusinessConfig): string {
  return `tel:${business.phone.replace(/\s/g, "")}`;
}

export function getFullAddress(business: BusinessConfig): string {
  return `${business.street}, ${business.city}, ${business.country}`;
}
