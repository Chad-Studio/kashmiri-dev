# Design System — Kashmiri.dev

## Overview

Kashmiri.dev is a calm, ad-free educational website about Kashmir built for readers in the Kashmir Valley. The visual personality is warm editorial print translated to the web: parchment cream surfaces, dark espresso ink, Newsreader serif headings, clean Source Sans 3 body text, and Chinar-terracotta accents. Layouts rely on spacious reading measure, 1px warm-border hairlines, and crisp light/dark polarity without noisy drop shadows or chrome clutter.

## Colors

- **Light Ground**: `#f6e9de` — warm valley paper canvas
- **Light Surface / Card**: `#fffaf6` — elevated card & browser stage fill
- **Light Ink**: `#260f06` — high-contrast espresso body & heading text
- **Light Secondary Ink**: `#6b3820` — warm chestnut labels & metadata
- **Primary Accent (Light)**: `#bf3700` — Chinar terracotta for primary CTAs & marks
- **Flame Highlight (Light)**: `#da4000` — active borders, focus rings, radial horizon glow
- **Light Hairline Border**: `#e0c1aa` — 1px section dividers & card frames
- **Dark Ground**: `#331409` — deep Chinar ember canvas (`.dark`)
- **Dark Surface / Card**: `#471e0f` — roasted walnut cards & elevated surfaces
- **Dark Chrome / Header**: `#240d06` — deepest ember for overlays & callout panels
- **Dark Ink**: `#fff5ed` — warm ivory reading ink
- **Dark Secondary Ink**: `#f2cab2` — soft peach secondary text
- **Primary Accent (Dark)**: `#ff7838` — luminous Chinar flame for dark mode highlights
- **Semantic Evidence Colors**: Established `#145c39` / `#e6f5ec` (light), Debated `#8a4500` / `#fcecd2` (light), Tradition `#184d80` / `#e4effa` (light)

## Typography

- **Serif Display**: `Newsreader Variable` (`assets/fonts/newsreader-latin-wght-normal.woff2`, weights 200–800, normal & italic). Used for page titles (`font-weight: 500`, tight `-0.03em` tracking), section headings, and brand wordmark.
- **Sans Body & UI**: `Source Sans 3 Variable` (`assets/fonts/source-sans-3-latin-wght-normal.woff2`, weights 200–900, normal & italic). Used for editorial descriptions, eyebrows, navigation, and data labels.
- **Sizing Hierarchy (1080p video scale)**: Closing hero wordmark `76px`; lower-third editorial headlines `36px`; eyebrows `28px` (above 2.6% short-side floor); secondary notes `28px–34px`.

## Elevation

Depth comes from warm tonal stepping (`#f6e9de` → `#fffaf6` in light, `#331409` → `#471e0f` in dark), crisp `1px–2px` borders (`#e0c1aa` / `#823c1d`), and soft warm ambient shadows behind the browser frame rather than harsh black drop shadows or glassmorphism blur.

## Components

- **Editorial Split Hero**: Two-column landing header pairing staggered serif headline + primary Chinar CTA button with an illustrated Kashmir Valley WebP plate.
- **Hairline Learning Index**: Border-divided 3+4 grid (`gap-px`) linking the 7 educational paths (`History`, `Language`, `Learn with AI`, `Stats`, `People`, `Civic Guide`, `Watch & Listen`).
- **Evidence-Tagged Timeline**: Vertical timeline rail with `Established`, `Debated`, and `Tradition` badges stopping explicitly at 1947.
- **Three-Script Comparison Columns**: Side-by-side cards for `Perso-Arabic`, `Devanagari`, and `Sharada` with script specimens and searchable vocabulary.
- **10-District Choropleth Map**: Interactive SVG map of the Kashmir Valley paired with Census 2011 and NSO 2025 metrics and light/dark theme toggle.
- **Copyable Prompt Cards**: Structured AI study/coding/CV recipes with highlighted bracket placeholders and copy confirmation buttons.

## Do's and Don'ts

### Do's
- Use exact Chinar Flame hex values (`#f6e9de`, `#fffaf6`, `#260f06`, `#bf3700`, `#331409`, `#ff7838`) and local `Newsreader Variable` / `Source Sans 3 Variable` fonts.
- Keep all reader-facing copy in plain English (CEFR B1/B2), accurate to 1947 history scope and exact Census/NSO data scopes.
- Frame real `1440×950` browser captures cleanly inside sleek warm browser mockups with authentic cursor interactions and focal zooms.

### Don'ts
- Do not place small screenshots in a dark neon void or add glowing orbs, lens flares, or corner-docked logos.
- Do not use static screens without scroll, zoom, or interactive cursor response.
- Do not display sub-28px readable callout text that fails legibility on mobile or triggers floor warnings.
