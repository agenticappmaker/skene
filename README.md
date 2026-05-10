# SKḖNĒ

> σκηνή — the room behind the actors. Greek tragedy and comedy, staged for our age.

A marketing + content site for SKḖNĒ, a touring Greek-theater company. Marble + Parthenon-stone aesthetic, deep SEO, six-play repertory.

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS — custom marble / Pentelic / terracotta palette
- next/font: Cinzel (display), Cormorant Garamond (serif), Inter (sans)
- JSON-LD structured data (PerformingGroup, TheaterEvent, Play, FAQPage, BreadcrumbList)
- Static sitemap + robots
- Optional Resend for contact form (no-ops without key)

## Routes

- `/` — homepage (hero + form, repertory, tragedy vs comedy, season, FAQ, CTA)
- `/plays` — full repertory
- `/plays/[slug]` — six static pages: antigone, oedipus-rex, medea, lysistrata, the-frogs, the-bacchae
- `/events` — touring season
- `/history` — long-form Greek-theater primer (deep SEO content)
- `/about` — company manifesto

## Local dev

```bash
npm install
npm run dev
# http://localhost:3210
```

## Build

```bash
npm run build
```

## Deploy

Deployed on Vercel. No env vars are required to render the site.

Optional:
- `RESEND_API_KEY` — enables real email delivery for the contact form
- `NEXT_PUBLIC_SITE_URL` — production canonical (defaults to `https://skene.show`)

---
© Smore Labs Inc.
