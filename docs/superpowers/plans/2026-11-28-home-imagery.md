# Home Imagery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add real, licensed, credited photographs to the Home page.

**Architecture:** Images are downloaded into `public/images/home/`, described by `ImageAsset` objects in mock data (content, later from API), and rendered by a shared `UiFigure` built on `<NuxtImg>` (ipx provider, default).

**Tech Stack:** Nuxt 4, @nuxt/image 2 (ipx), Tailwind v4, @nuxtjs/i18n.

**Spec:** `docs/superpowers/specs/2026-11-28-home-imagery-design.md`

## Global Constraints

- Licences allowed: Unsplash License, CC0, CC BY, CC BY-SA only; licence verified on the source page, not assumed.
- No photos of real people attached to the dummy people; no intimate spiritual/ritual scenes; no identifiable children as main subject.
- Every image: meaningful `alt` (or `alt=""` only if purely decorative), explicit `width`/`height`, visible credit linking to `sourceUrl`.
- Semantic tokens only; no raw hex; no `dark:` colour classes; text over images meets WCAG AA in both themes.
- No hard-coded UI strings (labels like "Photo:" go in `i18n/locales/en.json`); credits/alt are content and live in mocks.
- Hero image loads eagerly with high priority; all others `loading="lazy"`.
- Stored originals ≤ 2400px on the long edge and ≤ 600 KB each (JPEG).
- `npx eslint .` and `npm run build` pass.

## Review Focus

- Dark mode: hero/band text over photo stays readable (scrim from tokens).
- Missing optional image (`DomainLink.image` / `CultureTopic.image` undefined): card still renders cleanly.
- Narrow screens (360px): credit captions wrap, no overflow.
- Long credits (CC BY-SA author + licence) don't break card layout.
- CLS: no layout shift as images load (aspect ratio reserved).

---

### Task 1: Source and store images

**Files:** Create `public/images/home/*.jpg`, `public/images/home/CREDITS.md`, `public/images/home/manifest.json`.

**Produces:** `manifest.json` = array of `{ file, alt, width, height, credit, license, sourceUrl, use }` where `use` ∈ `hero | intro | band | domain:<NavKey> | culture:<index 0-3>`.

- [ ] Find 1 hero, 1 intro (textile close-up), 1 band (landscape), domain covers for history, timeline, culture, clans, places (people and population may reuse/omit), 4 culture covers matching the mock culture topics' categories. Sources: Unsplash, Wikimedia Commons.
- [ ] Verify each licence on its page; record author + licence + URL in CREDITS.md and manifest.json.
- [ ] Download, resize/compress to the constraint (use macOS `sips`), record final width/height.
- [ ] Commit `feat: add licensed home page photographs with credits`.

### Task 2: Image types, mock wiring, UiFigure

**Files:** Modify `app/types/content.ts`, `app/mocks/home.ts`, `i18n/locales/en.json`; Create `app/components/ui/UiFigure.vue`.

**Interfaces:**
- `ImageAsset { src: string; alt: string; width: number; height: number; credit: string; license: string; sourceUrl: string }`
- `HomeData.hero.image: ImageAsset`, `HomeData.intro.image: ImageAsset`, `HomeData.band: { image: ImageAsset; quote: string; attribution?: string }`, `DomainLink.image?: ImageAsset`, `CultureTopic.image?: ImageAsset`
- `UiFigure` props `{ image: ImageAsset; sizes?: string; priority?: boolean; ratio?: string; creditPosition?: 'below' | 'overlay' }`; renders `<figure>` + `<NuxtImg>` + `<figcaption>` credit link (i18n key `media.photoCredit` with `{credit}`/`{license}` params).

- [ ] Wire manifest values into mocks; implement UiFigure; lint + build. Commit `feat: add image asset type and UiFigure`.

### Task 3: Redesign sections with imagery

**Files:** Modify `app/components/home/{HomeHero,HomeIntro,HomeExplore,HomeCulture}.vue`, `app/pages/index.vue`; Create `app/components/home/HomeBand.vue`.

- [ ] Hero: full-bleed photo + token scrim, text AA both themes, priority image. Intro: text + textile figure. Explore/Culture: cover images (fallback to existing look when absent). HomeBand between Timeline and People.
- [ ] Use ui-ux-pro-max for layout decisions.
- [ ] Verify lint + build; built server `curl /` shows `<img` with `/_ipx/` srcs, credits, one h1. Commit `feat: redesign home sections with photography`.
