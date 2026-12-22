# Rud's Infotech — software development & IT solutions (Next.js App Router)

All editable content lives in `data/` (`company.ts` for About copy, `skills.ts`, `services.ts`, `projects.ts`, `team.ts`, `site-config.ts`).
Contact email, location, social URLs and production URL are still placeholders.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Where to change things

| What | File |
| --- | --- |
| Studio name, tagline, URL, email, location, socials, nav, SEO defaults | `data/site-config.ts` |
| Services (cards + /services sections), technology categories | `data/services.ts` |
| Projects (cards, filters, /work/[slug] pages, sitemap) | `data/projects.ts` |
| Developer profiles and company values | `data/team.ts` |
| FAQ questions (also feeds FAQ structured data) | `data/faqs.ts` |
| Homepage copy, tech strip, process steps, about block | `data/home.ts` |
| Contact form options / validation / submit handler | `lib/inquiry.ts` |
| Colours and fonts | `app/globals.css` (`@theme`) |

### Replacing images
Every image is `{ src, alt }`. Put files in `public/images/` and use `src: "/images/name.jpg"`.
Placeholders use `unsplash("<photo-id>")`; once none remain you can drop `images.remotePatterns` from `next.config.ts`.

### Before launch
- Set `siteUrl` in `data/site-config.ts` (or `NEXT_PUBLIC_SITE_URL`).
- Connect `submitInquiry()` in `lib/inquiry.ts` to an API route / email service / CRM (currently demo only).
- Replace "Concept Showcase" projects with real work and change `projectType` accordingly.
- Add real social URLs (empty `url` entries are hidden from links and structured data).
- Create real Privacy Policy and Terms pages and update `legal` links.
