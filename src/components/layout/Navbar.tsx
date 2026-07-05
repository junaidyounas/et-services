"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getPhoneTel } from "@/lib/business-utils";
import { cn } from "@/lib/utils";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const business = useBusiness();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-primary/10 bg-white shadow-sm transition-shadow duration-300",
        scrolled && "shadow-md",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={business.images.logo}
            alt={business.brand.name}
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <span className="hidden font-heading text-lg font-semibold text-primary sm:block">
            {business.brand.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === href ? "text-primary" : "text-foreground/70",
              )}
            >
              {label}
            </Link>
          ))}
          <a
            href={getPhoneTel(business)}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent/90"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-primary hover:bg-primary/10 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-primary/10 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium",
                  pathname === href
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-primary/5",
                )}
              >
                {label}
              </Link>
            ))}
            <a
              href={getPhoneTel(business)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              {business.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
