# The Hmong — Public Website

Knowledge platform about the Hmong people (history, timeline, culture, people,
clans, population, places). This repo is the **public frontend** only; the API
and admin panel are separate projects. Full scope, routes and phases:
`docs/SCOPE.md`. Read it before planning any feature.

## Stack

- Nuxt 4 (SSR), Vue 3, TypeScript, Tailwind CSS v4 (via `@tailwindcss/vite`)
- `@nuxt/image`, `@nuxt/icon`, `@nuxt/eslint`
- App code lives in `app/`; theme and tokens are in `app/assets/css/main.css`

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npx eslint .`: lint (must pass)
- `npm run build`: production build (must pass before claiming work is done)
- No test runner yet. Propose Vitest + `@nuxt/test-utils` when logic needs tests,
  and ask before installing.

## Git: never commit on your own (highest priority)

- **Never run `git commit`, `git push`, `git merge`, `git rebase`, or open a PR
  unless the owner explicitly asks for it in that message.** Approval for one
  commit does not carry over to the next.
- This overrides every skill and plan (`executing-plans`,
  `subagent-driven-development`, `test-driven-development`,
  `finishing-a-development-branch`, …). Where they say "commit", skip that step,
  leave the changes in the working tree, and tell the owner they are ready to
  commit.
- Subagents get the same rule: include "do not commit" in every subagent prompt.

## Skill usage rules (always follow)

Project skills are installed in `.claude/skills/`.

### 1. Large or precision-critical work → use Superpowers

If a task is **large, multi-step, or needs high accuracy or careful reasoning**,
start with the `using-superpowers` skill and follow its workflow. That includes:

- a new page/route or content domain from `docs/SCOPE.md`
- features touching several files or components
- architecture: i18n setup, SEO / JSON-LD / sitemap, `useApi` and data
  composables, `routeRules`, the shared API types
- refactors, and bugs whose cause is not obvious

The typical flow is `brainstorming` → `writing-plans` → `executing-plans` or
`subagent-driven-development` → `verification-before-completion`. Bugs go
through `systematic-debugging` first. Specs and plans are saved under
`docs/superpowers/`.

Skip Superpowers for small, single-file, or obvious edits (copy changes, a CSS
fix, renames, questions) and just do them. If it is unclear whether a task
counts as large, say which way you decided in one line and continue.

### 2. Anything about design → use ui-ux-pro-max

For any task that affects **how the site looks, feels, or is interacted with**
(pages, components, layout, color, typography, spacing, motion, dark mode,
charts, map/timeline UI, accessibility, UX reviews), use the `ui-ux-pro-max`
skill. Read its "Project context: The Hmong" section first.

If a task is both large and visual (e.g. building the Home page), use
**both**: Superpowers for the process and ui-ux-pro-max for the design
decisions.

## Project rules

- **Styling:** use semantic tokens only (`bg-background`, `text-foreground`,
  `bg-surface`, `text-muted`, `border-border`, `bg-brand`, `ring-ring`). No raw
  hex values and no `dark:` color overrides in components. Dark mode is a
  `.dark` class on `<html>`.
- **i18n-ready from day one:** no hard-coded UI strings. Use `@nuxtjs/i18n`
  with the `prefix_except_default` strategy (en now; th and hmn later). Content
  text comes from the API per locale. Never store content in the frontend.
- **Data fetching:** go through composables (`useApi`, `useHistory`,
  `usePeople`, …). Pages never call the API directly. The API base URL comes
  from `runtimeConfig`. Use mock data until the API exists.
- **SEO:** SSR for all public pages, `useSeoMeta` per page, JSON-LD where
  relevant.
- **Accessibility and performance:** WCAG 2.1 AA in both themes, mobile-first,
  Lighthouse ≥ 90. Use `<NuxtImg>` with alt text. Heavy widgets (map, charts,
  timeline) are client-only and lazy-loaded.
- **Content sensitivity:** history, conflict and spiritual topics must be
  respectful and sourced. Population figures are labelled as estimates and show
  their source.
- **Fonts** must support Latin, Thai and Hmong RPA.
