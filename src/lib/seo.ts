import type { BusinessConfig } from "@/lib/types/business";

export function buildJsonLd(business: BusinessConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: business.brand.name,
    description: business.brand.shortDescription,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      addressLocality: business.city,
      addressCountry: business.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.coordinates.lat,
      longitude: business.coordinates.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating,
      reviewCount: business.reviewCount,
    },
    url: business.mapUrl,
  };
}

export const siteRoutes = ["", "/services", "/about", "/contact"] as const;
