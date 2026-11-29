# Home page + site foundation — design (short)

Status: approved 2026-11-28

## Intent
Build the Home page (`/`, SCOPE §5) with dummy data, after first setting up the
reusable foundation: layout, shared components, page structure, data layer.

## Goals / non-goals
- Goals: default layout (header, nav, footer, skip link, theme toggle), i18n,
  data composables with mocks, typed models, Home page with 8 sections,
  placeholder pages for every nav route.
- Non-goals: real API, search behaviour, charts/map widgets, detail pages,
  th/hmn translations.
- Anti-goals: hard-coded UI strings, raw hex / `dark:` colour overrides, a
  SaaS/marketing look, population figures without "estimate" + source.

## Approaches
1. **Chosen:** add `@nuxtjs/i18n`, `@nuxtjs/color-mode`, `@nuxt/fonts`; mock
   data behind `useApi`/`useHome`. Matches CLAUDE.md rules directly.
2. Hand-rolled dark mode + Google Fonts `<link>`: fewer deps, but flash of
   wrong theme on SSR and external font requests. Rejected.
3. Hard-coded strings now, i18n later: violates project rules. Rejected.

## Design
- `app/layouts/default.vue`: `AppHeader`, `<main id="main">`, `AppFooter`.
- Components: `app/components/app/*` (header, footer, theme toggle, logo),
  `app/components/ui/*` (button, section heading, card),
  `app/components/home/*` (one per section).
- Home sections: Hero · Intro · Explore domains · Timeline highlights ·
  Featured people · Population at a glance (estimates + sources) · Culture
  spotlight · About CTA.
- Data: `useApi` (base URL from `runtimeConfig.public.apiBase`, `mock` flag),
  `useHome()` returns typed mock data via `useAsyncData`. Mocks in
  `app/mocks/`. Types in `app/types/`.
- Content text in mocks is dummy and lives only in mocks (stand-in for API).
- i18n: `prefix_except_default`, `en` only, `i18n/locales/en.json`.
- Fonts: Noto Serif (headings), Noto Sans + Noto Sans Thai (body).
- Images: no real assets yet; decorative pattern + placeholder surfaces
  instead of fake photos.
- Placeholder pages for all nav routes using a shared `PageComingSoon`.

## Left to the builder
Exact spacing, copy of dummy content, icon choices (lucide via Iconify).
