# JAY SHRI SHYAM TRANSPORT — Website

Informational marketing website for **JAY SHRI SHYAM TRANSPORT**, Mundka, Delhi — a transport and logistics provider serving customers across India with a fleet of 500+ vehicles. The visual identity (logo, colours and typography) is based on the supplied brand logo.

The site presents services, fleet categories, the enquiry process and contact options. It is **not** an online booking system: the contact form validates details in the browser and opens WhatsApp with a prefilled enquiry message to the selected phone number. Nothing is stored on a server.

## Tech stack

- Next.js 15 (App Router) with React 19 and TypeScript
- Tailwind CSS
- Lucide React icons
- Framer Motion (mobile navigation transitions) and lightweight CSS/IntersectionObserver section reveals
- ESLint (flat config) and `tsc --noEmit` for checks

## Routes

- `/` — Home
- `/about` — About the business and approach
- `/services` — Nine transport and logistics services
- `/fleet` — Fleet categories
- `/how-it-works` — Explanatory enquiry-to-delivery process (no online booking)
- `/contact` — Phone/WhatsApp details and WhatsApp enquiry form
- `/faq` — Eight answered questions
- `/sitemap.xml`, `/robots.txt` — Generated from the configured site URL

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production: yes | Public origin used for canonical URLs, Open Graph/Twitter metadata, `sitemap.xml` and `robots.txt`. Example: `https://www.your-domain.com`. Falls back to `http://localhost:3000` when unset. |

Copy `.env.example` to `.env.local` for local overrides. On Vercel, add `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** for Production (and Preview if desired).

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Production build (prerenders all routes)
npm run start      # Serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

## Deployment

1. Push the project to a Git provider and import it into Vercel (framework preset: Next.js; no custom build command needed).
2. Set `NEXT_PUBLIC_SITE_URL` to the final production origin.
3. Deploy. The build statically prerenders all seven pages plus `sitemap.xml` and `robots.txt`.
4. Replace `public/og-image.jpg` if a new social preview image is needed (1200×630 recommended).

Images are optimized with `next/image`: the homepage hero is self-hosted at `public/images/hero-truck.jpg`, the supplied brand logo is at `public/images/logo.jpg`, while other photographs load from `images.unsplash.com` (allow-listed in `next.config.ts`).

## Brand assets and theme

- Logo: `public/images/logo.jpg` is the optimized supplied logo, used in the header, footer and mobile navigation.
- Favicons: `public/icon.png` and `public/apple-icon.png` are generated from the logo.
- Social preview: `public/og-image.jpg` (1200×630) is built around the logo and brand colours.
- Theme palette (in `tailwind.config.ts`): deep blue `#173A6B`, logo red `#D32F2F` (mapped to the legacy `orange` utility name so existing components inherit it), banner green `#1E7A45`, gold `#E8B94A`, warm cream `#F7F4EC` and ink `#1B2430`. Bright accents on dark blue use gold; CTAs use red with white text.
- Interactions: lightweight CSS/IntersectionObserver reveals, CSS hero entrance animations and Framer Motion only for the lazily loaded mobile navigation drawer. `prefers-reduced-motion` is respected.

## Content and behavior notes

- Brand name and details follow the supplied logo and existing verified business content: JAY SHRI SHYAM TRANSPORT, Mundka, Delhi, India; All India service coverage; 500+ vehicles; phone numbers 9643579969, 9891897688 and 9891217787.
- No online payments, booking confirmations, GPS tracking, driver data, dashboards, email address or working hours are claimed.
- No establishment year, certifications, client names, awards or per-category fleet counts are invented.
- `src/data/site.ts` is the central source for business details, services, fleet categories, process steps and FAQ content.
