# Samra Roastery · محمصة سمراء

Bilingual (Arabic-first, RTL) marketing site for a Saudi specialty-coffee
roastery. Next.js App Router, statically generated per locale.

## Stack

- Next.js 16 (App Router, Turbopack) + React 19
- Tailwind CSS v4 (CSS-first `@theme`)
- next-intl v4 (`/ar`, `/en`, RTL/LTR flip)
- GSAP + ScrollTrigger, Lenis smooth scroll
- All illustration is inline SVG; only photos are raster

## Develop

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 (redirects to `/ar`).

## Environment

Copy `.env.example` to `.env.local` and set the deployed origin:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Used for canonical URLs, Open Graph/Twitter images, the sitemap, and JSON-LD.

## Images

Drop the generated photos into `public/images/` (4:5 portrait): `hero-pour.jpg`,
`farmer-cherries.jpg`, `terraces.jpg`, `roasting-drum.jpg`, `founder.jpg`.
Until they exist, `BlobPhoto` shows a branded placeholder.

Set the real WhatsApp number in `src/components/sections/Footer.tsx`
(`WHATSAPP_NUMBER`).

## Build & deploy

```bash
pnpm build
pnpm start
```

Pages are prerendered as static HTML per locale (SSG). A lightweight proxy
(`src/proxy.ts`, next-intl middleware) handles the `/` → `/ar` redirect and
locale negotiation, so deploy to a host that runs Next middleware
(Vercel, Netlify, or a Node server) rather than a pure static bucket.

On Vercel: import the repo, set `NEXT_PUBLIC_SITE_URL`, deploy.
