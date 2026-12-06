# The Hmong — Project Scope

> Status: Draft v0.1 · Last updated: 2026-11-28
> This repository: **Public website (frontend)** — Nuxt 4 + Tailwind CSS v4

---

## 1. Overview

**The Hmong** is a knowledge platform that collects, preserves, and presents information about the Hmong people: their origins, history, culture, significant events, influential people, clans, population, and where they live today.

The platform is made of three projects:

| Project | Purpose | Users | Repository |
| --- | --- | --- | --- |
| **Public website** | Displays content to the public | Visitors, researchers, students, Hmong community | `thehmong` (this repo) |
| **Admin panel** | Create, edit, and publish content | Editors, administrators | Separate repo (TBD) |
| **API** | Single backend serving both the public website and the admin panel | Public website, admin panel | Separate repo (TBD) |

```
┌──────────────────┐        ┌──────────────────┐
│  Public website  │        │   Admin panel    │
│  (Nuxt, SSR)     │        │                  │
└────────┬─────────┘        └────────┬─────────┘
         │  public, read-only        │  authenticated, read/write
         │  endpoints                │  endpoints
         └────────────┬──────────────┘
                      ▼
             ┌──────────────────┐
             │       API        │
             │ (stack TBD)      │
             └────────┬─────────┘
                      ▼
           Database + media storage
```

This document defines the scope of the **public website** in detail. The admin panel and API are covered only where the public website depends on them (sections 8 and 9).

---

## 2. Goals

1. Provide a trustworthy, well-sourced reference about the Hmong people.
2. Make content easy to browse, search, and share.
3. Be discoverable through search engines (SEO is a core requirement).
4. Be built for multiple languages from day one, even though only English ships first.
5. Let non-technical editors keep content up to date through the admin panel — no code changes needed to publish content.

### Non-goals (for now)

- Public user accounts, comments, or user-submitted content.
- Forums or social features.
- E-commerce or donations.
- Native mobile apps.

---

## 3. Languages (i18n)

| Language | Code | Status |
| --- | --- | --- |
| English | `en` | **Phase 1 — shipping** |
| Thai | `th` | Planned |
| Hmong | `hmn` (see open questions) | Planned |

### Requirements for Phase 1 (English only)

Even though only English ships, the codebase must be ready for more languages so adding Thai and Hmong later needs no rewrite:

- **No hard-coded UI text.** All interface strings live in locale files (e.g. `i18n/locales/en.json`), using `@nuxtjs/i18n`.
- **Locale-aware URLs.** Use the `prefix_except_default` strategy: English at `/history`, later Thai at `/th/history` and Hmong at `/hmn/history`.
- **Content comes from the API per locale.** Every content request sends the locale (e.g. `?locale=en` or `Accept-Language`). The API owns translated content; the frontend never stores content text.
- **Fallback.** If a translation is missing, show English and mark it as "Not yet translated" (later phases).
- **Dates and numbers** are formatted with `Intl` using the active locale.
- **Fonts** must support Thai script and Hmong RPA (Latin with tone letters) as well as English.
- **SEO per locale:** `<html lang>`, `hreflang` alternate links, and localized meta tags (enabled once a second language ships).

---

## 4. Content Domains

Each domain is managed in the admin panel and served by the API. All text fields are translatable.

### 4.1 Origins & History

The story of where the Hmong come from and how they arrived where they are today.

- Long-form articles split into chapters/eras (e.g. ancient origins, migration from China, life in Southeast Asia, the Secret War era, refugee period, diaspora today).
- Each article: title, slug, summary, cover image, rich-text body, era/period, related events, related people, sources.

### 4.2 Timeline of Significant Events

- Event: title, slug, date (supports exact date, year only, or approximate/range — e.g. "c. 1800s"), location, category (migration, conflict, political, cultural, etc.), summary, body, images, related people, sources.
- Displayed as an interactive, filterable timeline.

### 4.3 Culture

- Topics grouped by category, for example:
  - Festivals & ceremonies (Hmong New Year, weddings, funerals, *hu plig* soul calling)
  - Clothing & textiles (*paj ntaub* story cloths and embroidery)
  - Music & instruments (*qeej*, *raj*, *ncas*)
  - Beliefs & spirituality (shamanism, ancestor worship)
  - Language & writing (RPA, Pahawh Hmong)
  - Food
  - Oral traditions & folktales
- Each topic: title, slug, category, summary, cover image, rich-text body, gallery, sources.

### 4.4 Influential People

- Person: name (plus names in other scripts), slug, portrait, birth/death dates (can be partial or unknown), birthplace, field (leadership, politics, arts, sport, science, etc.), short bio, full biography, notable achievements, clan, related events, sources.
- Directory page with filters by field, country, and era.

### 4.5 Clans (Xeem)

- Clan: name (e.g. Vang, Xiong, Yang, Lee/Ly, Thao…), slug, alternate spellings, description, customs specific to the clan, notable members (links to People).
- Overview page listing all clans.

### 4.6 Population & Demographics

- Population figures by country/region and by year, each with its source and year of data.
- Displayed as charts (by country, over time) and summary stats (e.g. estimated global population).
- Clearly labelled as estimates, with the source shown on every figure.

### 4.7 Where the Hmong Live (Settlements)

- Interactive map showing countries and regions with Hmong communities (e.g. China, Laos, Vietnam, Thailand, Myanmar, United States, France, Australia, and others).
- Each location: name, coordinates/region, description, population estimate (linked to 4.6), history of settlement, related events.

### 4.8 Shared across all domains

- **Media** — images, video (embedded or hosted), audio (e.g. *qeej* recordings). Each item has a caption, credit/copyright, and alt text.
- **Sources** — books, articles, websites, interviews. Every content item can cite one or more sources.
- **Tags** — free tagging to link related content across domains.

---

## 5. Public Website — Pages & Routes

| Route | Page | Notes |
| --- | --- | --- |
| `/` | Home | Hero, intro, featured sections, highlighted events/people, population at a glance |
| `/history` | Origins & History overview | List of eras/articles |
| `/history/[slug]` | History article | |
| `/timeline` | Timeline | Filter by category and period |
| `/timeline/[slug]` | Event detail | |
| `/culture` | Culture overview | Grouped by category |
| `/culture/[category]` | Culture category | |
| `/culture/[category]/[slug]` | Culture topic | |
| `/people` | People directory | Filters + pagination |
| `/people/[slug]` | Person profile | |
| `/clans` | Clans overview | |
| `/clans/[slug]` | Clan detail | |
| `/population` | Population & demographics | Charts + table |
| `/places` | Map of settlements | |
| `/places/[slug]` | Place detail | |
| `/gallery` | Media gallery | Filter by type and topic |
| `/search` | Search results | |
| `/about` | About the project | Mission, team, how to contribute or report errors |
| `/sources` | Bibliography | All sources used across the site |
| `404` / error | Error pages | Localized |

> Route segments stay in English in all languages (only the locale prefix changes). This keeps slugs stable and simplifies `hreflang`.

---

## 6. Features (Phase 1)

### 6.1 Search
- Global search bar in the header.
- Searches across history, events, culture, people, clans, and places.
- Results grouped by content type, with a highlighted snippet.
- Search runs on the API; the frontend calls a single search endpoint.

### 6.2 Media gallery
- Grid of images, videos, and audio with filters.
- Lightbox viewer with caption and credits.
- Images served through `@nuxt/image` with responsive sizes and lazy loading.

### 6.3 Sources & citations
- Articles show numbered citations linking to a reference list at the bottom.
- Each source also appears on the global `/sources` page.

### 6.4 Dark mode
- Light / dark / system preference toggle, remembered across visits.
- Built on the existing Tailwind v4 semantic color tokens — no hard-coded colors in components.

### 6.5 Shared UI
- Header with main navigation, search, theme toggle, and (later) language switcher.
- Footer with links, about, and copyright.
- Breadcrumbs on detail pages.
- "Related content" blocks on detail pages.
- Share links (copy link, social).
- Responsive layout: mobile first.

---

## 7. Non-Functional Requirements

### 7.1 Rendering & SEO
- **SSR** (server-side rendering) for all public pages so content is indexable. Consider hybrid rendering / route caching (`routeRules`) for pages that change rarely.
- Per-page `title`, `description`, canonical URL, and Open Graph / Twitter cards (via `useSeoMeta`).
- Structured data (JSON-LD): `Article`, `Person`, `Event`, `Place`, `BreadcrumbList`.
- `sitemap.xml` (generated from API content) and `robots.txt`.
- Clean, human-readable slugs.

### 7.2 Performance
- Target Lighthouse score ≥ 90 for Performance, Accessibility, Best Practices, and SEO on mobile.
- Optimized, lazy-loaded images; heavy components (map, charts, timeline) are client-only and lazy-loaded.

### 7.3 Accessibility
- WCAG 2.1 AA.
- Keyboard navigation, visible focus states, alt text required on all images (enforced in admin).
- Sufficient color contrast in both light and dark themes.

### 7.4 Content sensitivity
- Content about history, conflict, and spiritual practice must be presented respectfully and backed by sources.
- Population figures and disputed history must show their source and, where relevant, note that figures are estimates or contested.
- Media must carry credit and usage rights.

### 7.5 Code quality
- TypeScript throughout; shared API response types.
- ESLint (`@nuxt/eslint`) passing in CI.
- Data fetching through composables (e.g. `useApi`, `useHistory`, `usePeople`) — pages never call the API directly.
- API base URL configured via `runtimeConfig` / environment variables.
- **Git commits are made by the owner only.** AI assistants (Claude Code and its subagents) must never run `git commit`, `git push`, merge, rebase or open PRs on their own — not even when a skill or plan says "commit". Leave changes uncommitted (staging is fine) and wait for an explicit instruction from the owner.

---

## 8. API — What the Public Website Needs

The API is a separate project serving both the public website and the admin panel. Its stack is **not yet decided**. The public website expects:

- **Public, read-only endpoints** (no authentication), returning **published** content only.
- **Locale parameter** on every content request; response includes the resolved locale and which locales are available for that item.
- **List endpoints** with pagination, filtering (category, era, country, field…), and sorting.
- **Detail endpoints by slug.**
- **Search endpoint** across all content types.
- **Sitemap data endpoint** (all published slugs + last updated date).
- Consistent JSON response shape and error format.
- Media URLs that support resizing (or are compatible with `@nuxt/image` providers).
- Caching headers (`ETag` / `Cache-Control`) for public endpoints.

Admin endpoints (authenticated, read/write) live in the same API but are outside the scope of this document.

---

## 9. Admin Panel — Summary

Out of scope for this repo, listed here for context:

- Login and role-based access (e.g. Admin, Editor).
- CRUD for every content domain in section 4.
- Rich-text editor, media upload and library, source management.
- Draft → Published workflow (only published content is visible on the public site).
- Per-language content editing (Thai and Hmong added later).
- Basic audit log (who changed what and when).

---

## 10. Phases

### Phase 1 — Foundation (English)
- [ ] Project setup: Nuxt 4, Tailwind v4 theme, ESLint ✅ (partly done)
- [ ] i18n setup with `@nuxtjs/i18n` (English only, structure ready for `th` and `hmn`)
- [ ] Layout: header, footer, navigation, dark mode
- [ ] API client composables + environment config (use mock data until the API is ready)
- [ ] Home page
- [ ] History + Timeline
- [ ] Culture
- [ ] People + Clans
- [ ] Population + Places (charts + map)
- [ ] Gallery
- [ ] Search
- [ ] Sources & citations
- [ ] SEO: meta, JSON-LD, sitemap, robots
- [ ] Accessibility and performance pass
- [ ] Deployment

### Phase 2 — Multi-language
- [ ] Thai UI strings + content
- [ ] Hmong UI strings + content
- [ ] Language switcher, `hreflang`, translation fallback notice

### Phase 3 — Later ideas (not committed)
- Contributor submissions / "suggest a correction" form
- Family/clan tree visualisations
- Audio pronunciation for Hmong terms
- Offline/PWA support

---

## 11. Open Questions

1. **API stack** — framework, database, and hosting are still to be decided.
2. **Hmong language code and dialect** — `hmn` (generic), or separate White Hmong (`mww`) and Green/Mong Leng (`hnj`)? Which script(s) — RPA only, or also Pahawh?
3. **Map library** — e.g. Leaflet / MapLibre (open source) vs. Mapbox / Google Maps (paid, API key).
4. **Chart library** for population data.
5. **Search engine** — database full-text search vs. a dedicated engine (Meilisearch, Algolia, Typesense).
6. **Media hosting** — where images, video, and audio are stored, and whether videos are self-hosted or embedded (YouTube/Vimeo).
7. **Hosting / deployment** for the public website (must support SSR — e.g. Vercel, Netlify, Cloudflare, or a Node server).
8. **Content sources and permissions** — who supplies the initial content, and what rights we hold for images and texts.
9. **Domain name** and branding (logo, color palette beyond the current theme).
