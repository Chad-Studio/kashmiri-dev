# Kashmiri.dev — Design System

## Design Philosophy

A vibrant, warm **digital reading room** anchored in the flame-orange and deep-ember pigments of the Hangul crest logo (`public/images/brand-icon.png`): **Chinar Flame (`#da4000` / `#bf3700`) & Sunlit Peach** (`#f6e9de` sunlit peach canvas, `#fffaf6` crisp cream panels, `#bf3700` vivid flame orange actions, and a blazing `#bf3700` orange masthead/footer accented with `#fff3bf` cream-gold) in light mode, and **Deep Ember & Luminous Flame (`#ff7838`)** (`#331409` ember canvas, `#471e0f` spiced ember panels, `#240d06` deep ember masthead/footer, and glowing `#ff7838` luminous flame primary actions) in dark mode.

## Color Palette & Contrast (WCAG 2.2 AA+)

| Token                  | Light Mode                                                    | Dark Mode                                      | Role                                     |
| :--------------------- | :------------------------------------------------------------ | :--------------------------------------------- | :--------------------------------------- |
| `--chrome`             | `#bf3700` (blazing Chinar flame)                              | `#240d06` (deep ember night)                   | Persistent masthead & footer bar         |
| `--background`         | `#f6e9de` (sunlit peach-cream)                                | `#331409` (warm ember shadow)                  | Primary canvas                           |
| `--card`               | `#fffaf6` (crisp cream paper)                                 | `#471e0f` (elevated toasted ember)             | Elevated cards & panels                  |
| `--foreground`         | `#260f06` (deep espresso ink)                                 | `#fff5ed` (warm peach-ivory ink)               | Primary text                             |
| `--muted-foreground`   | `#6b3820` (warm burnt sienna ink)                             | `#f2cab2` (soft sunlit peach ink)              | Captions, metadata                       |
| `--primary`            | `#bf3700` (flame orange, ≥5.38:1 card; `#da4000` ring/accent) | `#ff7838` (luminous flame orange, ≥6.3:1 card) | Primary CTAs, active nav, focus emphasis |
| `--primary-foreground` | `#ffffff`                                                     | `#1f0902`                                      | Label on solid `--primary`               |
| `--border`             | `#e0c1aa` (peach sandstone hairline)                          | `#823c1d` (warm ember hairline)                | Hairline dividers & card borders         |

### Semantic Evidence Tokens (Never Color-Only)

- **Established (`--evidence-established`)**: Deodar emerald (`#145c39` light / `#7be8b5` dark) paired with `ShieldCheck`.
- **Debated (`--evidence-debated`)**: Saffron amber (`#8a4500` light / `#ffd37d` dark) paired with `Scale`.
- **Tradition (`--evidence-tradition`)**: Indigo slate (`#184d80` light / `#96cdff` dark) paired with `ScrollText`.

## Typography

- **Display / Headings (`--font-serif`)**: `"Newsreader Variable"` (upright + italic, `font-optical-sizing: auto`, `h1` weight `500`, `h2–h4` weight `600`, `tracking: -0.025em`).
- **Body / Controls (`--font-sans`)**: `"Source Sans 3 Variable"` (upright + italic, `1rem`, `1.5`–`1.65` line height, `tabular-nums` for figures/dates).
- **Subsetting**: Self-hosted `@fontsource-variable/*` fonts declare only `latin` and `latin-ext` `.woff2` subsets, omitting unused Greek, Cyrillic, and Vietnamese assets.
- **Code / Prompts (`--font-mono`)**: System monospace stack.

## Editorial Layout, Visuals & Performance

- **Distilled Editorial Hairline Index**: Favor open-air composition, typographic hierarchy, and hairline rules (`border-t border-border`, `.kashmir-rule`) over repetitive card grids, decorative icon boxes, and redundant pill rails — including the homepage 7-path index, inline `ReadingTrail`, and compact `SiteFooter`.
- **Editorial Illustrations (`public/images/editorial/`)**: Compressed `.webp` plates (`< 85 KB` each, responsive variants for `hero-valley` and `history-heritage`, plus four alpha-matted `craft-*` cutout plates on `/people`). Scenic plates (`hero-valley`, `history-heritage`) use `.editorial-plate-tone` (`mix-blend-mode: multiply` with `sepia(0.08)` onto `#fffaf6` cream cards in light mode, and calibrated ember inversion `invert(0.85) hue-rotate(188deg) sepia(0.36) saturate(1.32) contrast(1.06)` with `mix-blend-mode: lighten` in dark mode so warm mist and flame-gold Chinar leaves emerge smoothly on `#331409`/`#471e0f` ember surfaces). Craft plates (`pashmina`, `papier-mache`, `walnut`, `copperware`) carry native alpha transparency and sit on `.editorial-craft-stage` (crisp cream card in light mode, subtle radial peach-ivory glow in dark mode).
- **Kashmir SVG Visual Language (`src/components/KashmirMotifs.tsx`)**: Bespoke zero-dependency inline vectors and interactive chronological ribbons tied to Kashmir's geography and scripts — `PirPanjalHorizon` (3-ridge mountain contour above the footer), `ChinarMark` (5-lobed Chinar stroke mark), `ValleyMiniMap` (10-district hairline silhouette from `@/data/district-map`), `ScriptSpecimenVisual` (Perso-Arabic, Devanagari, and bespoke SVG Sharada manuscript calligraphy), `HistorySpanVisual` (`3000 BCE → 1947 CE`), and `PoetLineageStrip` (`1320 → 1952`).
- **Native Zero-Dependency Data Visuals**: Charts and comparisons on `/stats` (district ranking bars, literacy gap dumbbells, 100-person waffle, and 10-district SVG map) are rendered directly in semantic HTML/SVG and CSS rather than Recharts, keeping every bar keyboard-focusable and avoiding heavy charting bundles.
- **Lazy-Loaded Reading Room Search**: Global search (`⌘K` / `/`) loads on demand via `React.lazy` and `Suspense` on first open, keeping `cmdk` and content datasets out of the initial page payload.

## Craft Motif, Shape & Motion

- **Khatamband Hairline (`.kashmir-rule`)**: Thin editorial rule centered with a tiny geometric diamond node, echoing Kashmiri geometric wood lattice without adding visual weight.
- **Corner Radius**: Base `--radius: 0.625rem`; `rounded-xl` for major cards/dialogs, `rounded-md` for inputs/buttons, `rounded-full` for filter pills and badges.
- **Zero-Dependency Motion Architecture (`src/components/Reveal.tsx` & `src/styles.css`)**:
  - Easing curves in `:root`: `--ease-out-expo` and `--ease-out-quint`.
  - **SSR-Safe `Reveal` & `AnimatedNumber`**: `Reveal` never renders `data-reveal="hidden"` during SSR and leaves elements near or above the initial fold immediately visible (`top <= 0.94 * innerHeight`) for zero LCP penalty, revealing lower sections via `IntersectionObserver` with `<= 200ms` stagger. `AnimatedNumber` matches SSR output identically on mount and tweens interactive changes via `requestAnimationFrame` cubic ease-out.
  - **GPU-Composited Primitives**: `.animate-editorial-in`, `.animate-plate-in`, `.kashmir-draw` (`stroke-draw`), `.waffle-cell-in`, `.reveal-unmask`, `.editorial-plate-img` hover scale, and a passive scroll-driven `1.5px` header reading progress hairline updated via `scaleX` directly on a DOM ref; every animation and transition degrades cleanly under `prefers-reduced-motion: reduce`.
- **Touch & Keyboard Floor**: Minimum `40–44px` interactive tap targets, `touch-action: manipulation`, `overscroll-behavior: contain` on dialogs/sheets, visible `2px` focus rings, and keyboard access for every chart/table control.
