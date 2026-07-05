import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import type { CSSProperties } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { BusinessProvider } from "@/components/providers/BusinessProvider";
import { loadBusinessConfig } from "@/lib/load-business";
import { buildJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const business = loadBusinessConfig();
  return {
    title: business.seo.title,
    description: business.seo.description,
    keywords: business.seo.keywords,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const business = loadBusinessConfig();
  const jsonLd = buildJsonLd(business);

  return (
    <html lang="en" className={`${inter.variable} ${barlow.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        style={
          {
            "--color-primary": business.theme.primary,
            "--color-accent": business.theme.accent,
            "--color-cream": business.theme.cream,
            "--color-foreground": business.theme.foreground,
          } as CSSProperties
        }
      >
        <BusinessProvider config={business}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </BusinessProvider>
      </body>
    </html>
  );
}
