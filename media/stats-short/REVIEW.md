# Review — Kashmir Valley in Numbers (`media/stats-short/`)

## Creative calls & alternatives skipped

- **Picked Storyline A (*Ten Districts, One Picture*)**: Uses the real 10-district Kashmir Valley geoBoundaries SVG map as the recurring anchor across alternating Chinar Flame light (`#f6e9de` / `#fffaf6`) and deep ember (`#331409`) polarity beats, combining kinetic counters (`tabular-nums`), horizontal ranking bars, and a 100-home proportion matrix.
- **Not built**: Storyline B (*The 100-Household Village* pure tile allegory without map geography) and Storyline C (*Srinagar vs. The Valley* split-screen duel).
- **Safe-zone geometry**: Every readable figure, label, bar, source citation, and caption sits strictly inside `y = [296, 1236]` and `x = [120, 880]` (`x <= 776` below `y = 840`) to clear TikTok, Instagram Reels, and YouTube Shorts overlays without requiring safe-zone opt-outs. Only non-text background glow and bottom mountain ridges sit in the outer margins (`data-layout-ignore="true"`).

## What was measured vs. looked at

- **Measured (`hyperframes check --strict --json`, 309 samples + 256 craft samples + 300 motion samples)**:
  - `lint`: 0 errors, 0 warnings across all 7 compositions (`index.html`, 5 scene sub-compositions, `captions.html`).
  - `runtime`: 0 console errors or failed requests; 4 self-hosted variable fonts loaded (`Newsreader Variable` normal/italic, `Source Sans 3 Variable` normal/italic).
  - `layout`: 0 errors, 0 warnings, 0 info findings across all 9 midpoint samples (plus 0 `outside_safe_zone`, 0 `content_overlap`, 0 `text_occluded`).
  - `contrast`: 49 / 49 sampled text elements passed WCAG AA.
  - `motion` (`index.motion.json`): 0 errors (`appearsBy`, `staysInFrame`, `keepsMoving` all passed).
  - `craft`: 0 warnings (`line_unread`, `dead_stretch`, `text_below_floor`, `first_frame_empty`, `film_silent` all clean).
  - `audio`: Synthesized 120 BPM marimba/pulse WAV (`/bin/ffmpeg`, normalized `-15.5 LUFS`, `-1.5 dBTP` target) probed cleanly with `hyperframes audio --json`; **sound was measured quantitatively, not heard by human ears**.
- **Looked at (`snapshot --review` + targeted stills)**:
  - Inspected `review-beats.jpg`, `review-phone.jpg` (360 px width legibility), `review-seam-01.jpg` through `review-seam-04.jpg`, and post-fix full frames at `16.8s` and `26.6s`.
  - Verified exact data integrity against `src/data/stats.ts` and `src/data/district-map.ts`: `6,888,475` people (Census 2011), `62.97%` combined age 7+ literacy (explicitly contrasting `61.51%` naive district average), `615,571` unincorporated local businesses (NSO ASUSE 2025), and `97.41%` home internet vs `6.66%` fixed Wi-Fi (NSO CMS: Telecom Jan–Mar 2025).

## Weakest shot & future polish

- **Weakest beat**: The `scene-literacy` opening (`5.0s–5.3s`) transitions from a circular `#331409` flood into a solo numeral blur-in for ~0.45s before the methodology pill and choropleth map join; starting the map outline faintly earlier (`t = 0.25s`) would pack even stronger visual density in the opening half-second.

## Warnings kept on purpose

- None — `hyperframes check --strict --json` passed with 0 errors, 0 warnings, and 0 info findings.
