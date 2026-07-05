import { loadBusinessConfig } from "@/lib/load-business";
import { getFullAddress, getPhoneTel } from "@/lib/business-utils";
import Link from "next/link";

export function Footer() {
  const business = loadBusinessConfig();

  return (
    <footer className="border-t border-primary/15 bg-white text-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="font-heading text-xl font-semibold text-primary">
            {business.brand.name}
          </h3>
          <p className="mt-3 text-sm text-muted">{business.brand.shortDescription}</p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/services" className="hover:text-primary">Services</Link></li>
            <li><Link href="/about" className="hover:text-primary">About</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>{getFullAddress(business)}</li>
            <li>
              <a href={getPhoneTel(business)} className="font-medium text-primary hover:text-accent">
                {business.phone}
              </a>
            </li>
            {business.facebook && (
              <li>
                <a
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  Facebook
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary/10 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {business.brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
