# Quiet-luxury restyle: design

**Why:** the current look reads as generic, "AI-made": too many patterns (zig-zag
textile stripes, diamond motifs), three loud brand colours at once, gold uppercase
eyebrows and pill badges everywhere, four alternating section backgrounds.
The owner wants it clean, spacious and premium (Apple-like), with a few tasteful
animations.

## Approaches

1. **Monochrome with one quiet brand colour (chosen).** Warm off-white / near-black,
   deep indigo only for links and focus. Hmong identity is carried by the photography.
2. Pure black and white, no brand colour: cleanest, but loses identity.
3. Dark-first with gold accent: premium, but a cliché and reads like a product brand.

## Design

- **Colour:** neutrals tuned to Apple-like greys; `brand` = deep indigo for links,
  focus and small highlights. Secondary/accent palettes stay defined but are no
  longer used for decoration. Two section backgrounds only: `background` and
  `surface-muted` bands.
- **Type:** Inter (Latin, Latin-ext for Hmong RPA) with Noto Sans Thai fallback.
  Large, tight-tracked semibold headings; no serif. Eyebrows are small muted
  sentence-case text.
- **Shapes:** pill buttons (primary = foreground on background), borderless cards
  on `surface-muted` with large radii, rounded imagery, hairline borders only
  where structure needs them.
- **Removed:** `textile-stripe`, diamond motifs in About and footer, pill badges
  (replaced with muted text), accent left-borders. Logo simplified to one fine mark.
- **Motion (restrained):** scroll reveal (fade + 24px rise, staggered in grids)
  via a `v-reveal` directive with an IntersectionObserver; hero entrance on load
  in CSS; slow image zoom on card hover with arrow nudge; population bars grow in
  when visible; glass header that gains a hairline once scrolled; animated mobile
  menu; fade page transition. All motion is off under `prefers-reduced-motion`,
  and content is only hidden for reveal once a pre-paint script has marked JS as
  available.

## Constraints kept

WCAG 2.1 AA in both themes, semantic tokens only, no hard-coded strings, image
credits unchanged, population estimates still labelled with source and year.
