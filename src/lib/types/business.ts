export type BusinessTheme = {
  primary: string;
  accent: string;
  cream: string;
  foreground: string;
};

export type BusinessImages = {
  logo: string;
  hero: string;
  about: string;
};

export type ServiceItem = {
  id: string;
  icon: string;
  image: string;
  name: string;
  description: string;
};

export type FeaturedService = {
  id: string;
  image: string;
  name: string;
  description: string;
};

export type WhyChooseUsItem = {
  icon: string;
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type StoreHours = {
  days: string;
  hours: string;
};

export type TrustBadge = {
  icon: string;
  label: string;
};

export type BusinessSeo = {
  title: string;
  description: string;
  keywords: string;
};

export type BusinessConfig = {
  phone: string;
  whatsapp: string;
  email: string;
  street: string;
  city: string;
  country: string;
  countryCode: string;
  coordinates: { lat: number; lng: number };
  mapUrl: string;
  mapEmbedUrl: string;
  rating: number;
  reviewCount: number;
  facebook?: string;
  theme: BusinessTheme;
  images: BusinessImages;
  brand: {
    name: string;
    tagline: string;
    shortDescription: string;
    ownerName: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    badge: string;
  };
  services: ServiceItem[];
  featuredServices: FeaturedService[];
  about: {
    title: string;
    paragraphs: string[];
  };
  reviewsQuote: string;
  whyChooseUs: WhyChooseUsItem[];
  faq: FaqItem[];
  hours: StoreHours[];
  hoursNote: string;
  seo: BusinessSeo;
  trustBadges: TrustBadge[];
};
