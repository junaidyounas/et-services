# E&T Services Car Repairs — Website Template

A Next.js marketing website for car repair garages. Pre-configured for **E&T Services Car Repairs** in Kilkenny, Ireland.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Rebrand for a New Client

**Edit only these files:**

1. **[`BUSINESS.md`](./BUSINESS.md)** — all client-specific content (name, phone, address, services, SEO, theme colors, etc.)
2. **`public/images/`** — replace logo and garage photos

The bottom of `BUSINESS.md` contains an AI rebrand guide mapping every YAML field to what it controls on the site.

**Do not edit** `src/components/` unless adding new features — those are shared template code.

## Tech Stack

- Next.js 16 (App Router)
- React 19, TypeScript
- Tailwind CSS v4
- Framer Motion
- gray-matter (parses `BUSINESS.md` at build time)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home |
| `/services` | Service categories & showcase |
| `/about` | Garage story |
| `/contact` | Map, hours, contact form, WhatsApp |

## Deployment

Deploy to [Vercel](https://vercel.com):

```bash
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` to your production domain for sitemap/robots.
