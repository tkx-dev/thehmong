# Home page + Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site foundation (i18n, theme, fonts, layout, data layer) plus a Home page with 8 sections on mock data.

**Architecture:** Nuxt 4 app dir. Default layout wraps every page. Pages read data only through composables (`useHome` → `useApi`); `useApi` returns mocks while `runtimeConfig.public.apiMock` is true. All UI strings via `@nuxtjs/i18n` keys.

**Tech Stack:** Nuxt 4, Vue 3, TS, Tailwind v4, @nuxtjs/i18n, @nuxtjs/color-mode, @nuxt/fonts, @nuxt/icon (lucide).

**Spec:** `docs/superpowers/specs/2026-11-28-home-page-foundation-design.md`

## Global Constraints

- Semantic tokens only (`bg-background`, `text-foreground`, `bg-surface`, `text-muted`, `border-border`, `bg-brand`, `text-brand-foreground`, `ring-ring`, plus tokens added in Task 1). No raw hex, no `dark:` colour classes in components.
- No hard-coded UI strings in templates; use `$t()` / `t()` with keys in `i18n/locales/en.json`.
- i18n strategy `prefix_except_default`, default `en`.
- Dark mode = `.dark` on `<html>` (color-mode `classSuffix: ''`).
- Fonts: Noto Serif (headings), Noto Sans + Noto Sans Thai (body). Body ≥ 16px, line-height ≥ 1.6.
- Population figures always show "estimate" label + source + year.
- Icons via `<Icon name="lucide:…">`; icon-only buttons have `aria-label`.
- Verification (no test runner): `npx eslint .` passes, `npm run build` passes, SSR HTML check with curl.

## Review Focus

- Mobile nav: menu opens/closes by keyboard, `aria-expanded` reflects state, closes on route change.
- Theme toggle on SSR: no hydration mismatch (toggle wrapped in `<ClientOnly>` with same-size fallback).
- Long strings (Thai/Hmong later): cards and nav wrap, no horizontal overflow at 360px.
- Every nav link resolves to a page (no 404) — verified by curl loop in Task 5.
- Focus visibility: every interactive element shows `ring-ring` focus ring in both themes.

---

### Task 1: Modules, config, theme tokens, fonts

**Files:** Modify `nuxt.config.ts`, `app/assets/css/main.css`, `package.json`; Create `i18n/locales/en.json`, `i18n/i18n.config.ts` (if needed).

- [ ] Install: `npm i @nuxtjs/i18n @nuxtjs/color-mode @nuxt/fonts @iconify-json/lucide`
- [ ] nuxt.config: add modules; `i18n: { strategy: 'prefix_except_default', defaultLocale: 'en', locales: [{ code: 'en', language: 'en-US', file: 'en.json', name: 'English' }] }`; `colorMode: { classSuffix: '', preference: 'system', fallback: 'light' }`; `fonts` families for Noto Serif, Noto Sans, Noto Sans Thai; `runtimeConfig.public: { apiBase: '', apiMock: true }`; `app.head` htmlAttrs lang handled by i18n `useLocaleHead`.
- [ ] main.css: add tokens `--surface-muted`, `--brand-subtle`, `--accent` (+ foreground) for light/dark, `--font-serif`/`--font-sans` theme vars; base heading font serif, body line-height 1.65.
- [ ] Verify `npm run build` passes. Commit `chore: add i18n, color-mode, fonts and theme tokens`.

### Task 2: Types, mocks, useApi, useHome

**Files:** Create `app/types/content.ts`, `app/mocks/home.ts`, `app/composables/useApi.ts`, `app/composables/useHome.ts`.

**Interfaces (produces):**
- Types: `TimelineEvent { slug, title, dateLabel, year, category, summary }`, `PersonSummary { slug, name, field, lifespan, summary }`, `PopulationFigure { country, countryCode, estimate: number, year, source }`, `CultureTopic { slug, category, title, summary, icon }`, `DomainLink { key: NavKey, to, icon, count }`, `HomeData { hero: { title, subtitle }, intro: { body }, domains, events, people, population: { globalEstimate, year, source, figures }, culture }`.
- `useApi<T>(path: string, mock: () => T)` → `Promise<T>` (returns mock when `apiMock`, else `$fetch` with `baseURL` + `locale` query).
- `useHome()` → `useAsyncData('home', …)` result of `HomeData`.
- Mock text marked as dummy; population figures cite a source and year.

- [ ] Implement; verify `npx eslint .`. Commit `feat: add content types, mock data and data composables`.

### Task 3: Layout + app chrome + UI primitives

**Files:** Create `app/layouts/default.vue`, `app/components/app/{AppHeader,AppFooter,AppLogo,ThemeToggle,SkipLink}.vue`, `app/components/ui/{UiButton,UiSectionHeading,UiCard}.vue`, `app/utils/navigation.ts`; Modify `app/app.vue`.

**Interfaces (produces):** `navItems: { key: NavKey; to: string }[]` (history, timeline, culture, people, clans, population, places, gallery, about); `NavKey` type. `UiButton` props `{ to?, variant: 'primary'|'secondary'|'ghost' }`. `UiSectionHeading` props `{ eyebrow?, title, description? }`.

- [ ] app.vue: `<NuxtLayout><NuxtPage/></NuxtLayout>` + `NuxtRouteAnnouncer`, `useLocaleHead` html attrs.
- [ ] Header: sticky, logo, desktop nav ≥ lg, search link (`/search`), ThemeToggle, mobile disclosure menu (Review Focus items 1, 3, 5). Links via `localePath`.
- [ ] Footer: grouped links, mission line, copyright with current year via i18n param.
- [ ] Verify lint + build. Commit `feat: add default layout, header, footer and UI primitives`.

### Task 4: Home sections + page

**Files:** Create `app/components/home/{HomeHero,HomeIntro,HomeExplore,HomeTimeline,HomePeople,HomePopulation,HomeCulture,HomeAbout}.vue`, `app/pages/index.vue`.

- [ ] Each section takes its slice of `HomeData` as a prop; page calls `useHome()` and `useSeoMeta` (title/description from i18n). Population section shows estimate label, source, year per figure, numbers via `Intl.NumberFormat(locale)`; bars are plain CSS widths (no chart lib).
- [ ] Verify build; `curl localhost:3000/` contains hero title and "estimate". Commit `feat: build home page sections with mock data`.

### Task 5: Placeholder pages

**Files:** Create `app/components/app/PageComingSoon.vue`, `app/pages/{history,timeline,culture,people,clans,population,places,gallery,about,search,sources}/index.vue`.

- [ ] Each page: `useSeoMeta` + `<PageComingSoon :title="$t('nav.x')" />`.
- [ ] Verify: curl loop over all nav routes returns 200. Lint + build. Commit `feat: add placeholder pages for all routes`.
