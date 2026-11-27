# Storyboard — Kashmiri.dev Walkthrough Promo (26s · 1920×1080 · 30fps)

**Format:** 1920×1080, 30fps (26.0s / 780 frames)
**Audio:** Locally synthesized D-major felt-harp ambient underscore (`assets/audio/underscore.wav`) + soft UI click SFX (`click-1.wav`, `click-2.wav`, `click-theme.wav`) + subtle paper-transition air brushes (`whoosh-soft.wav`)
**Style basis:** `DESIGN.md` & `SPEC.md` (Kashmiri.dev Chinar Flame Light & Dark palette, Newsreader Variable + Source Sans 3 Variable)

---

## Asset Audit

| Asset | Type | Assign to Beat | Role |
| --- | --- | --- | --- |
| `assets/screens/home-light.png` | 1440×950 capture | Beat 1 (`scene-1-home`) | Live `/` landing page inside warm browser mockup |
| `assets/screens/history-light.png` | 1440×950 capture | Beat 2 (`scene-2-history`) | Live `/history` timeline & evidence key |
| `assets/screens/language-light.png` | 1440×950 capture | Beat 3 (`scene-3-language`) | Live `/language` 3 scripts & vocabulary |
| `assets/screens/stats-light.png` | 1440×950 capture | Beat 4 (`scene-4-stats`) | Live `/stats` 10-district map (light mode) |
| `assets/screens/stats-dark.png` | 1440×950 capture | Beat 4 (`scene-4-stats`) | Live `/stats` 10-district map (dark mode after iris) |
| `assets/screens/learn-ai-light.png` | 1440×950 capture | Beat 5 (`scene-5-ai`) | Live `/learn-ai` study prompts & AI safety |
| `assets/brand-icon.png` | 512×512 RGBA PNG | Beat 6 (`scene-6-cta`) | Official Hangul crest lockup at closing CTA |
| `assets/fonts/newsreader-*.woff2` | Variable font | All beats | Display serif headings & callouts |
| `assets/fonts/source-sans-3-*.woff2` | Variable font | All beats | Body, eyebrows, URL bar & CTA copy |

---

## Per-Beat Direction

### BEAT 1 — HOME & READING ROOM (0.0s–4.6s · `compositions/scene-1-home.html`)
- **Concept:** Open immediately inside the calm Chinar-cream studio. The live Kashmiri.dev homepage stands crisp inside a warm editorial browser frame while the viewport drifts downward across the hero plate and 7-path learning index, then a cursor clicks "History".
- **Visual & Camera:** Frame 0 already shows the browser window (`1540×950` staged cleanly inside `1920×1080` margins, subtle `scale: 0.96 -> 1.0` settle over `0.6s power3.out`). The real `/` screenshot smoothly pans/zooms (`scale 1.0 -> 1.06`, gentle `y` scroll inside browser viewport) from the Valley split hero into the Learning Index. Lower-left editorial callout card (`#fffaf6`, 4px `#bf3700` left accent bar) enters smoothly (`0.25s`, blur `6px->0`) and holds clean contrast: `KASHMIRI.DEV` / `A calm digital reading room for Kashmir`.
- **Cursor & Transition:** At `3.5s`, vector pointer cursor sweeps smoothly to the History card (`4.10s`), depresses (`scale 0.86`), triggering `click-1.wav` at `4.13s`, followed by a zoom-push exit (`scale 1.0->1.04`, `blur 10px`, `0.3s power3.in`) into Beat 2.

### BEAT 2 — EVIDENCE-AWARE HISTORY TO 1947 (4.6s–9.2s · `compositions/scene-2-history.html`)
- **Concept:** History without politics or guesswork—the browser lands on `kashmiri.dev/history`, showcasing the heritage banner, Neolithic-to-1947 span, and distinct `Established`, `Debated`, and `Tradition` evidence badges.
- **Visual & Camera:** Arrives from the click rebound (`scale 1.05->1.0`, `blur 10px->0`, `0.4s power3.out`). Viewport scrolls gently to reveal the evidence key and Neolithic/Buddhist/Karkota entries while the browser stage performs a smooth focal zoom (`scale 1.0->1.14`, origin upper-left toward the timeline cards). Lower-third callout slides cleanly into bottom-left safe area (`HISTORY · NEOLITHIC TO 1947` / `Archaeology, debate, and tradition clearly marked`).
- **Cursor & Transition:** At `8.2s`, cursor moves to the top nav `"Language"` link and clicks at `8.80s` (`click-2.wav` at `8.83s`), whipping smoothly leftward (`x: -140`, `blur 14px`, `0.28s power3.in`).

### BEAT 3 — KOSHUR SCRIPTS & VOCABULARY (9.2s–13.8s · `compositions/scene-3-language.html`)
- **Concept:** Koshur in three scripts—Perso-Arabic, Devanagari, and Sharada—plus everyday words and phrases.
- **Visual & Camera:** Enters from right (`x: +140->0`, `blur 14px->0`, `0.38s power3.out`). Browser renders `kashmiri.dev/language`; camera pushes smoothly toward the three script columns (`scale 1.0->1.13`) and pans gently from `Perso-Arabic` across `Devanagari` to `Sharada` while scrolling toward the searchable vocabulary strip. Lower-third callout blurs cleanly into position (`LANGUAGE · KOSHUR` / `Three scripts, common words, and everyday phrases`).
- **Cursor & Transition:** At `12.8s`, cursor moves to the top nav `"Stats"` link and clicks at `13.40s` (`click-1.wav` at `13.43s`), transitioning cleanly into Beat 4.

### BEAT 4 — VALLEY STATS: LIGHT → DARK THEME SHOWCASE (13.8s–19.4s · `compositions/scene-4-stats.html`)
- **Concept:** Real 10-district Valley numbers from Census 2011 and NSO 2025—and the calm reading experience in both daylight paper and deep Chinar ember dark mode.
- **Visual & Camera:**
  - `13.8s–16.4s` (Light): Browser displays `kashmiri.dev/stats` light mode, zooming smoothly toward the 10-district Valley choropleth map (`scale 1.0->1.12`). Lower-third callout reads `VALLEY STATS · 10 DISTRICTS` / `Census 2011 and 2025 NSO figures by district`.
  - `16.0s–17.0s` (Theme Toggle Iris): Cursor glides smoothly to the Moon theme button in the top-right header of `/stats` and clicks at `16.40s` (`click-theme.wav` at `16.41s`). A radial `clip-path: circle()` floods outward from the Moon icon (`0.55s power2.inOut`), flipping the entire studio ground (`#f6e9de -> #331409`), browser chrome (`#fffaf6 -> #240d06`), screenshot (`stats-light.png -> stats-dark.png`), and lower-third callout (`#fffaf6/#260f06 -> #240d06/#fff5ed` with `#ff7838` flame accent)!
  - `17.0s–19.4s` (Dark): Calm slow pan across the dark-mode district map and summary metrics; lower-third updates subtly to `WARM LIGHT & DARK THEMES` / `Built for comfortable reading, day or night`.
- **Transition:** Smooth upward glide (`y: -110`, `blur 12px`, `0.3s power3.in`) returning to light studio ground.

### BEAT 5 — LEARN WITH AI (19.4s–23.0s · `compositions/scene-5-ai.html`)
- **Concept:** Practical, copyable study prompts and AI verification tips.
- **Visual & Camera:** Browser rises gently into place (`y: +110->0`, `blur 12px->0`, `0.38s power3.out`) displaying `kashmiri.dev/learn-ai`. Viewport scrolls down to the structured Exam / English / Coding / CV prompt recipe grid while zooming slightly (`scale 1.0->1.12`). Cursor moves to a `"Copy prompt"` button and clicks at `21.20s` (`click-2.wav` at `21.23s`), illuminating a crisp `"Copied"` confirmation indicator. Lower-third callout: `LEARN WITH AI` / `Study prompts and checks for fake content`.
- **Transition:** Browser scales down cleanly (`scale 1.0->0.88`, `opacity 1->0`, `0.32s power2.in`) as the warm ground clears for the closing lockup.

### BEAT 6 — CLOSING CREST & CTA (23.0s–26.0s · `compositions/scene-6-cta.html`)
- **Concept:** Calm, authoritative closing lockup anchored by the real Hangul crest and exact CTA.
- **Visual & Camera:** Centered on warm `#f6e9de` paper with subtle `#da4000` radial glow above: `assets/brand-icon.png` (`160×160px`) scales smoothly from `0.85->1.0` (`0.45s back.out(1.2)`), followed by staggered reveal of `kashmiri.dev` (`Newsreader Variable`, `80px`, `.dev` in `#bf3700`) and the primary CTA line `Free to read, no ads or tracking` (`Source Sans 3 Variable`, `36px`, `#260f06`), plus a clean quiet scope strip (`History to 1947 · Koshur · Stats · Civic Guide · Learn with AI` at `28px` `#6b3820`). All elements settle by `23.85s` and hold crisp for `2.15s` until `26.0s` while the underscore resolves and fades.
