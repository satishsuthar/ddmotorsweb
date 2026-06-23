# DD Motors — Product Requirements Document

## Original Problem Statement
Build an awesome-looking, animation-rich, jaw-dropping marketing website for an Indian
car service centre branded **"DD Motors"** (Jodhpur, tagline *"Drive With Confidence"*).
The user supplied a business-card logo photo (metallic royal-blue gear + stylized car/"C"
mark). Goal: set a benchmark, best-in-class automotive website. Logo to be extracted/
upgraded and the whole site themed around its look & feel.

## User Choices (gathered up-front)
- Services: ALL — general servicing & repairs, premium detailing & customisation,
  express car wash, tyres/batteries/spares.
- Visual vibe: "Surprise me — go jaw-dropping" (designer's discretion).
- Site type: **Marketing site only, NO functional backend forms.**
- Contact details: placeholders / dummy.
- Brand: DD Motors, Jodhpur. Tagline: Drive With Confidence.

## Architecture / Tech
- **Frontend only** (no backend used). React 19 + CRA/craco + Tailwind CSS.
- Animation: `framer-motion`; smooth scroll: `lenis`; marquees: `react-fast-marquee`.
- Theme: dark cinematic — metallic royal blue (#1A56DB) + chrome/silver + charcoal/black.
- Fonts: **Clash Display** (headings, Fontshare) + **Outfit** (body, Google Fonts).
- Logo: upgraded premium logomark generated via image tool (gear + car/"C") used in
  nav/footer/favicon; wordmark rendered in site typography.
- Hero background: bespoke generated cinematic blue-car-in-studio image.
- Env compatibility fix: stripped WDS4-only dev-server keys in `craco.config.js`
  (`onBeforeSetupMiddleware`/`onAfterSetupMiddleware`/`https`) for webpack-dev-server v5.

## Key Files
- `src/App.js` — composes all sections inside `SmoothScroll`.
- `src/components/` — Navbar, Hero, BrandStrip, Stats, Services, Process, Showcase,
  WhyUs, Testimonials, Contact, Footer, Reveal, SmoothScroll.
- `src/data/site.js` — all content + media URLs.

## User Personas
- Car owners in Jodhpur (Indian mass-market + luxury) seeking trustworthy servicing,
  detailing, wash, tyres/batteries.
- Brand owner wanting a premium, credibility-building web presence.

## Core Requirements (static)
- Cinematic hero, services showcase, trust/stats, process, gallery, testimonials,
  brands-serviced strip, contact + working hours, footer. Rich animations throughout.

## Implemented (2026-06-23)
- Full single-page site: Navbar (sticky glass + mobile menu), Hero (parallax + staggered
  reveal), BrandStrip (marquee), Stats (scroll counters), Services (4 cards), Process
  (animated timeline), Showcase (horizontal-scroll-on-vertical-scroll), WhyUs (features +
  98% badge), Testimonials (dual marquees), Contact (client-side form w/ sonner toast +
  WhatsApp/call), Footer (links, socials, giant brand wordmark, back-to-top).
- Verified by testing agent: 100% frontend pass, 0 console errors, desktop + mobile.

## Enhanced (2026-06-23 — animation pass)
- Added heavy automotive-themed motion: tachometer scroll-progress bar, hero speed-line
  streaks + rotating gear watermark, dashboard RPM-gauge stat counters, a car that drives
  down the process timeline, 3D-tilt + headlight-sweep service cards, spinning gears in the
  brand marquee, rotating gear accents (process/contact), and shine sweeps on all CTAs.
- Re-verified by testing agent: 100% pass, zero regressions, zero console errors.

## Backlog / Future (P1/P2)
- P1: Wire the contact form to a real backend (FastAPI + MongoDB) to capture enquiries
  + email/WhatsApp notifications (currently client-side only by user choice).
- P1: Real Google Map embed + actual address/phone once provided.
- P2: Before/after detailing slider, services detail pages, blog, multi-language (Hindi).
- P2: SEO meta/OG images, sitemap, analytics, performance image optimization.

## Next Tasks
- Collect real contact details, logo preference confirmation, and decide if the
  callback form should persist leads to a database.
