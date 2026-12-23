# JAY SHRI SHYAM TRANSPORT — Website

Informational marketing website for **JAY SHRI SHYAM TRANSPORT**, Mundka, Delhi — a transport and logistics provider serving customers across India with a fleet of 500+ vehicles. The visual identity (logo, colours and typography) is based on the supplied brand logo.

The site presents services, fleet categories, the enquiry process and contact options. It is **not** an online booking system: the contact form validates details in the browser and opens WhatsApp with a prefilled enquiry message to the selected phone number. Nothing is stored on a server.

## Tech stack

- Next.js 15 (App Router) with React 19 and TypeScript
- Tailwind CSS
- Lucide React icons
- Framer Motion (mobile navigation transitions) and lightweight CSS/IntersectionObserver section reveals
- English and Hindi (Devanagari) content with `next/font` (Plus Jakarta Sans and Noto Sans Devanagari)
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
npm run build      # Production build
npm run start      # Serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

## Deployment

1. Push the project to a Git provider and import it into Vercel (framework preset: Next.js; no custom build command needed).
2. Set `NEXT_PUBLIC_SITE_URL` to the final production origin.
3. Deploy. The seven content routes are server-rendered on demand so the `lang` cookie can select English or Hindi HTML; `sitemap.xml` and `robots.txt` are static.
4. Replace `public/og-image.jpg` if a new social preview image is needed (1200×630 recommended).

Images are optimized with `next/image` and self-hosted: the supplied brand logo is at `public/images/logo.jpg`, the homepage hero is at `public/images/hero-india-highway.jpg`, and India-focused transport photographs are under `public/images/india/`. No remote image hosts are required.

### Photography sources

The transport photographs are sourced from Pexels (free to use under the [Pexels license](https://www.pexels.com/license/)) and optimised into `public/images/`:

- Hero: Pexels photo `41304149`
- Highway / intercity: Pexels photos `20139392`, `14166329`
- Trucks and fleet: Pexels photos `5205123`, `20922619`, `29057942`, `29057946`, `29057947`, `29057949`, `29057952`, `29057953`, `13922927`, `38150523`, `40973748`
- Loading and shifting: Pexels photos `40010253`, `9226958`, `39351202`
- Warehouse and forklifts: Pexels photos `4483862`, `4487360`, `29480712`, `29491402`
- Night transit: Pexels photo `12788115`

Replace any of these files with your own licensed photographs while keeping the same filenames, or update the paths in `src/data/site.ts` and the component-level image constants.

## Language and call tab

- English is the default. The **Hindi / English** control in the navbar sets a `lang` cookie (`en` or `hi`) and refreshes the current route; the preference then persists across navigation and page reloads. On Hindi pages the control reads **English**.
- `src/lib/i18n.ts` reads the cookie on the server (`getLang()`), and the root layout sets `<html lang="en-IN">` or `<html lang="hi-IN">`. Navigation, all seven pages, forms, validation messages, footer, WhatsApp button, call tab and structured data switch with the cookie.
- Content lives in `src/data/site.ts` (English) and `src/data/site.hi.ts` (Hindi). `src/data/localized.ts` selects the right set for the current language. Keep both files in sync when content changes.
- A fixed **GET A CALL** tab sits on the left edge and calls the primary contact, Vijay Kumar (`tel:+918285650293`). Its label is `GET A CALL` in English and `कॉल करें` in Hindi. On phones and tablets the tab is more compact and the page containers reserve a matching gutter so it does not cover content.
- To reset the language during local testing, clear the `lang` cookie for the site (or use a private window).

## Brand assets and theme

- Logo: `public/images/logo.jpg` is the optimized supplied logo, used in the header, footer and mobile navigation.
- Favicons: `public/icon.png` and `public/apple-icon.png` are generated from the logo.
- Social preview: `public/og-image.jpg` (1200×630) is built around the logo and brand colours.
- Theme palette (in `tailwind.config.ts`): deep blue `#173A6B`, logo red `#D32F2F` (mapped to the legacy `orange` utility name so existing components inherit it), banner green `#1E7A45`, gold `#E8B94A`, warm cream `#F7F4EC` and ink `#1B2430`. Bright accents on dark blue use gold; CTAs use red with white text.
- Interactions: lightweight CSS/IntersectionObserver reveals, CSS hero entrance animations and Framer Motion only for the lazily loaded mobile navigation drawer. `prefers-reduced-motion` is respected.

## Content and behavior notes

- Brand name and details follow the supplied logo and existing verified business content: JAY SHRI SHYAM TRANSPORT, Mundka, Delhi, India; All India service coverage; 500+ vehicles; phone numbers 8285650293, 9643579969, 9891217787 and 9891897688. Vijay Kumar (8285650293) is the primary WhatsApp contact and is listed first for calls and WhatsApp enquiries.
- No online payments, booking confirmations, GPS tracking, driver data, dashboards, email address or working hours are claimed.
- No establishment year, certifications, client names, awards or per-category fleet counts are invented.
- `src/data/site.ts` (English) and `src/data/site.hi.ts` (Hindi) are the sources for business details, services, fleet categories, process steps and FAQ content.
- The contact form remains a client-side WhatsApp handoff in both languages: it validates in the browser, prepares a prefilled WhatsApp message to the selected number (Vijay Kumar by default), and states that details are not saved on a server.
