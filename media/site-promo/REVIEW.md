# Review — Kashmiri.dev Walkthrough Promo

## Creative Calls & Storylines Not Built
- **Built**: *The Guided Reading Room* (26.0s, 1920×1080, 30fps) — a cursor-driven walkthrough inside sleek Chinar-warm browser mockups linking real `1440×950` live captures across `/`, `/history`, `/language`, `/stats` (light → dark iris flood from the Moon toggle), `/learn-ai`, and the closing `brand-icon.png` CTA lockup (`kashmiri.dev — Free to read, no ads or tracking`).
- **Not built**: *Three Worlds Without Chrome* (borderless full-bleed crops on music beat cuts) and *Student Study Session* (dark-first single continuous scroll from AI prompt to verification).

## What Was Measured vs. Looked At
- **Measured (`hyperframes check --strict --json`)**: 0 errors and 0 warnings across `lint` (7 files), `runtime`, `layout` (0 overlaps/clipping/overflow), `motion` (`index.motion.json`, 300 samples), `contrast` (11/11 WCAG AA passed), `craft` (208 samples; no `line_unread`, `dead_stretch`, `text_below_floor`, `first_frame_empty`, or `film_silent`), and `audio`.
- **Audio (measured quantitatively, not heard)**: Synthesized locally via `/bin/ffmpeg` (`underscore.wav`, `click-1.wav`, `click-2.wav`, `click-theme.wav`, `whoosh-soft.wav`, 48kHz PCM stereo) and analyzed via `hyperframes audio --json` + `ffprobe` for peak timing, integrated loudness, and zero clipping.
- **Looked at (`snapshot --review` + `--at` + rendered MP4 stills)**: Inspected `review-beats.jpg`, `review-phone.jpg`, `review-seam-01..05.jpg`, and key action frames (`4.10s`, `8.80s`, `16.72s` mid-iris, `21.55s`), plus rendered MP4 stills.

## Fixes Applied During Review
- Anchored `scene-2-history` and `scene-5-ai` zoom origins to `y: 0%` so scaling never clips the top sticky Kashmiri.dev orange navbar.
- Hid `#s4-world-light` immediately after the radial iris completes at `t=3.25s` in `scene-4-stats` so covered light text cannot cause dark-mode contrast/occlusion overlap.
- Replaced duplicate `fromTo` exit/click calls with `tl.to()` so GSAP `immediateRender` never overrides pre-tween baselines.
- Tightened closing topics strip in `scene-6-cta` to `"History, Koshur, Stats & AI"` (`2.58s` visible hold) to clear `line_unread` under `--strict`.

## Weakest Shot & Kept Warnings
- **Weakest shot**: `scene-1-home` scrolls slightly downward during the 3.3s zoom toward the Learning Index, cropping the top half of the header late in the beat (intentional scroll feel, though a dedicated scrolled capture stitch would allow scrolling even deeper into the 4 secondary paths).
- **Warnings kept**: None (`check --strict --json` passed with 0 errors and 0 warnings).
