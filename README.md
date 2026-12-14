# Dr. Sunita Chouhan — Women's Healthcare & Gynaec Laparoscopy Flagship

Dedicated multi-page Next.js App Router portfolio, clinical specialization directory, and editorial health journal for **Dr. Sunita Chouhan** (`MBBS, MS OB-GYN, F.MAS, FICOG`), Consultant in Obstetrics & Gynaecology at Kokilaben Dhirubhai Ambani Hospital, Indore and Women's Care Clinic, Vijay Nagar, Indore.

## Tech Stack
- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- **Styling & Typography:** Tailwind CSS v4, self-hosted Fontshare (`Satoshi`, `Clash Display`) + `Instrument Serif` & `Cormorant Garamond`
- **Motion:** Framer Motion, GSAP ScrollTrigger & Lenis Smooth Scroll
- **SEO / AEO / GEO:** Per-route Metadata, dynamic `sitemap.xml`, AI-crawler friendly `robots.txt`, `public/llms.txt`, `public/llms-full.txt`, and structured JSON-LD (`Physician`, `MedicalClinic`, `MedicalProcedure`, `MedicalScholarlyArticle`, `FAQPage`, `BreadcrumbList`)

## Routes
- `/` — Editorial Flagship Overview
- `/about` — Verified Academic Qualifications, Leadership & Career Timeline
- `/specializations` & `/specializations/[slug]` — 6 Dedicated Clinical Treatment Pages
- `/articles` & `/articles/[slug]` — Articles, Clinical Guides & Doctor's Reflections (with built-in Browser Draft Preview)
- `/patient-info` — OPD Timings, Fee Clarity, Preparation Checklist & FAQs
- `/contact` — Dual Indore Clinic Locations & Multi-Step Appointment Request Drawer

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Custom Domain SEO

```bash
npm run lint
npm run build
npm run start
```

Before deploying to your live domain (e.g., Vercel or custom hosting), set the canonical site URL environment variable:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

This automatically updates canonical tags, OpenGraph URLs, `/sitemap.xml`, `/robots.txt`, and JSON-LD `@id` references.

## Publishing New Articles or Reflections
Add new entries to the `ARTICLES` array in `src/data/articles-data.ts` (or draft & export JSON directly via the **Share a Doctor's Thought** tool on `/articles`).
