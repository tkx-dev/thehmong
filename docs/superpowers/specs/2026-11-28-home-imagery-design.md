# Home page imagery — design (short)

Status: approved 2026-11-28

## Intent
Make the Home page feel alive with real, properly licensed photographs instead
of only CSS patterns and initials.

## Goals / non-goals / anti-goals
- Goals: real photos in Hero, Intro, Explore cards, Culture spotlight, and one
  full-width photo band; every image has alt text and a visible credit.
- Non-goals: photos for the dummy people (they keep initials); a gallery page.
- Anti-goals: unlicensed or unattributed images; real-person photos attached to
  fictitious people; intimate spiritual/ritual scenes; identifiable children;
  hotlinked images; layout shift.

## Approaches
1. **Chosen:** download Unsplash + Wikimedia Commons images into
   `public/images/home/`, serve via `<NuxtImg>` (WebP/AVIF, sized). Stable, fast,
   no third-party requests from visitors.
2. Hotlink originals via `<NuxtImg>` remote domains — simpler, but slower,
   fragile and leaks visitor requests. Rejected.

## Design
- Type `ImageAsset { src, alt, width, height, credit, license, sourceUrl }`
  in `app/types/content.ts`. Mock data references images (images are content,
  will come from the API).
- `HomeData.hero.image`, `HomeData.intro.image`, `DomainLink.image?`,
  `CultureTopic.image?`, new `HomeData.band { image, quote }` (quote is dummy
  content).
- Shared `UiFigure` (NuxtImg + credit caption linking to `sourceUrl`).
- Hero: full-bleed photo with token-based scrim; text AA in both themes;
  hero image `preload`/`fetchpriority=high`, others lazy.
- New `HomeBand` between Timeline and People.
- Licences allowed: Unsplash License, CC0, CC BY, CC BY-SA (attribution shown).
  A manifest `public/images/home/CREDITS.md` records each file's source,
  author, licence and URL.

## Left to the builder
Exact image picks (within the rules above), crops, scrim strength, card ratios.
