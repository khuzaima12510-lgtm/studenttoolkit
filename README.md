# StudentToolkit (Next.js production build)

This is the Milestone 1–2 rebuild of StudentToolkit per `StudentToolkit_Production_Roadmap.md`:
migrated from a hash-routed Vite SPA to **Next.js 15 App Router** with real routes, SEO metadata,
sitemap/robots, and ad-slot placeholders, while preserving all 4 original tools and their
DOCX/PDF generation logic.

## What changed from the original project

- **Routing:** `#/cgpa-calculator` etc. → real paths: `/tools/cgpa-calculator`,
  `/tools/cover-page-generator`, `/tools/resume-builder`, `/tools/assignment-checker`,
  `/privacy`, `/terms`.
- **SEO:** Per-route `generateMetadata`/`export const metadata`, canonical URLs, JSON-LD
  (`WebSite` + `SoftwareApplication` per tool), `app/sitemap.ts`, `app/robots.ts`.
- **Backend:** `server.ts` (Express) → Next.js Route Handlers under `src/app/api/**`. DOCX
  generation and analysis are now **pure Node** (`docx` npm package for writing,
  `jszip` + `fast-xml-parser` for reading/analyzing uploaded `.docx` files) — the Python
  dependency has been fully removed, so this deploys cleanly to Vercel serverless.
- **Ads:** `src/components/AdSlot.tsx` — reserves layout space (fixes CLS) and renders a visible
  placeholder locally; wire up real AdSense once you have a publisher ID (see Ads section).
- **Cross-tool handoff:** the "use this GPA in my resume" flow now uses `sessionStorage` +
  `router.push` instead of shared React state (since each tool is its own route/page now).
- **Privacy Policy:** updated to disclose ad/analytics cookies (required for AdSense approval).
- **Cookie consent banner:** `src/components/ConsentBanner.tsx` — lightweight CMP-lite banner
  gating personalized ads/analytics until the visitor accepts (see Ads section for how to wire
  it to real AdSense/GA4 consent mode).
- **New tools:** Percentage↔GPA Converter, Word/Page Count Estimator, and Grade/Marks Predictor
  added under `/tools/*` — quick-win, client-only tools with no backend cost (Milestone 4).
- **Guides section:** `/guides` with initial cornerstone SEO articles (Milestone 5 starter set).

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values as you get them
npm run dev
```

Requires **Node.js 18+** only — the Python dependency has been removed, DOCX generation/analysis
now runs entirely in Node.

## Design system

Full visual reskin: light mint/teal theme (replacing the earlier dark slate/indigo look),
modeled after a reference brief. All tokens live in `src/app/globals.css` as CSS variables
exposed to Tailwind v4 via `@theme inline`, so they're used as normal utility classes
(`bg-mint`, `text-ink`, `bg-accent-dark`, etc.) everywhere in the codebase — no hardcoded hex
values scattered through components.

| Token | Value | Use |
|---|---|---|
| `--color-surface` | `#ffffff` | Base background, cards |
| `--color-mint` | `#eaf7f2` | Hero/alternating section backgrounds |
| `--color-mint-deep` | `#dcf0e6` | Nested cards inside mint sections |
| `--color-cream` | `#faf9f4` | Secondary alternating band |
| `--color-ink` | `#0e3b34` | Headings, primary text |
| `--color-body` | `#4a6a63` | Body copy |
| `--color-muted` | `#7d9b93` | Captions, placeholders |
| `--color-accent` | `#12b787` | Links, highlights, active nav |
| `--color-accent-dark` | `#0e3b34` | Solid pill buttons |
| `--color-border` / `--color-border-strong` | `#dbeee6` / `#bfe0d3` | Card/input borders |

**Typography:** Manrope (display/headings, self-hosted via `@fontsource/manrope`) + Inter (body,
`@fontsource/inter`) — installed as npm packages rather than loaded from Google Fonts CDN, so
there's no external font dependency at build or runtime.

**Components to know about:**
- `src/components/FaqAccordion.tsx` — reusable rounded-card FAQ accordion, used on the homepage
- `src/components/AdSlot.tsx`, `ConsentBanner.tsx`, `AnalyticsScripts.tsx` — restyled to match
- Status colors (rose = error, amber = warning, emerald = success) were intentionally left as
  Tailwind defaults in the tool components — these are semantic, not brand colors.

If extending the design further, add new tokens to `globals.css` rather than reaching for raw
Tailwind color classes (`slate-*`, `indigo-*`, etc.) — keeps the whole app consistent as one
palette instead of drifting file by file.

## Deployment

DOCX generation and analysis are now pure Node (no Python required), so this deploys cleanly to
**Vercel** (or any Node host) with zero extra runtime setup. Just set your env vars and deploy —
no Docker/Python image needed anymore.

```bash
npm install
cp .env.example .env.local
npm run build && npm run start   # or: vercel deploy
```

## Environment variables

See `.env.example`. Nothing is required to run locally — `AdSlot` and analytics silently
no-op/placeholder until you set `NEXT_PUBLIC_ADSENSE_CLIENT` / `NEXT_PUBLIC_GA_MEASUREMENT_ID`.

## Ads

1. Apply for Google AdSense once the site has real content + traffic (a bare tool site with no
   guides/content tends to get rejected — see roadmap §4 point 6 on the `/guides` content plan).
2. Once approved, set `NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX` and uncomment the
   AdSense `<script>` tag in `src/app/layout.tsx`.
3. `AdSlot` will automatically switch from the dev placeholder to a real `<ins class="adsbygoogle">`
   unit — no other code changes needed.
4. Update `public/ads.txt` with your real publisher line.
5. Add a consent banner (CMP) before enabling personalized ads for EU/UK visitors — not yet
   implemented, tracked as a Milestone 2 task.

## What's NOT done yet (remaining roadmap items)

- [ ] Swap in-memory rate limiter (`src/lib/rateLimiter.ts`) for `@upstash/ratelimit` before
      running multiple instances/regions
- [ ] Wire the `ConsentBanner` decision into full CMP-grade per-vendor consent (current version
      is binary accept/essential-only, which covers GDPR "prior consent" basics but isn't a
      certified CMP — swap for Cookiebot/Funding Choices before scaling EU/UK traffic)
- [ ] Expand `/guides` beyond the initial 3 starter articles — more long-tail SEO content
- [ ] More quick-win tools: Citation Generator, class timetable builder, cover letter generator
- [ ] Full mobile device pass + Lighthouse CI gate (Milestone 3)
- [ ] Sentry error monitoring, UptimeRobot health checks
- [ ] Real AdSense account + approval (needs live domain + traffic first) + Google Search Console
      verification + submit sitemap
- [ ] Optional accounts / saved drafts / Pro tier (Milestone 6, longer-term)

## Project structure

```
src/
  app/
    layout.tsx              root layout, global SEO metadata, JSON-LD
    page.tsx                homepage
    sitemap.ts / robots.ts
    privacy/ terms/          legal pages
    tools/
      cgpa-calculator/
      cover-page-generator/
      resume-builder/
      assignment-checker/
      percentage-gpa-converter/
      word-page-count-estimator/
      grade-predictor/          each: page.tsx with route-level metadata
    guides/
      page.tsx                 guides index
      how-cgpa-is-calculated-pakistan/
      hec-thesis-formatting-guidelines/
      fresh-graduate-resume-tips-pakistan/
    api/
      assignment-checker/analyze/route.ts   (Node docx analysis, no Python)
      cover-page/generate-docx/route.ts     (Node docx generation, no Python)
      resume/generate-docx/route.ts         (Node docx generation, no Python)
      health/route.ts
  components/
    NavBar, Footer, AdSlot, ConsentBanner, AnalyticsScripts
    CGPACalculator, CoverPageGenerator, ResumeBuilder, AssignmentChecker
    PercentageGpaConverter, WordPageCountEstimator, GradePredictor
  data/universities.ts       grading scales & cover page templates per university
  lib/
    types.ts
    guides.ts                 shared guide metadata registry
    rateLimiter.ts
    docx/
      generateCoverPage.ts     Node `docx` package port of the old Python script
      generateResume.ts        Node `docx` package port of the old Python script
      analyzeFormatting.ts     jszip + fast-xml-parser OOXML analysis
```
