# Review: Kashmiri.dev Launch Showreel

**Deliverable:** `media/launch-reel/out/kashmiri-launch-reel.mp4` (`1920×1080`, `30 fps`, `18.00s`, `6.4 MB` H.264 + AAC)  
**Composition:** `media/launch-reel/index.html`

## Creative Choices

- **Brand fidelity over generic SaaS templates:** Built directly from Kashmiri.dev's editorial voice and exact Chinar Flame palette (`#f6e9de` paper, `#fffaf6` card, `#260f06` espresso ink, `#bf3700` primary, `#da4000` flame, `#240d06` deep ember, `#331409` canvas, `#471e0f` surface, `#fff5ed` ivory ink, `#ff7838` luminous flame). Reserving Cream-Gold (`#fff3bf`) solely for the drop flash and Chapter 05 flurry gives the climax immediate contrast against the warm ember/paper cadence.
- **Single transforming motif:** Kashmiri.dev's Hangul stag crest (`assets/images/brand-icon.png`) and Chinar Flame spark/dot lead every transition: timeline marker on `3000 BCE–1947`, vector selection cursor and *shirorekha* stroke in Koshur's three scripts, 10 Valley district nodes coiling into the `7.50s` midpoint burst (`97.41%` Valley home internet / 100-home waffle), district spotlight on the actual 10-district SVG map, 9-node AI lattice (`Study faster. Check claims.`), flurry `CUBIC-BEZIER(0.22, 1, 0.36, 1)` tracer and pixel mosaic, and finally the Chinar dot bouncing onto `Kashmiri.dev`.
- **Editorial and factual accuracy:** History opens and ends strictly at `3000 BCE–1947 CE` with `Established`, `Debated`, and `Tradition` tags. Language displays authentic Perso-Arabic (`کٲشُر` RTL), Devanagari (`कॉशुर` LTR), and Sharada SVG/script forms using self-hosted `Newsreader Variable`, `Source Sans 3 Variable`, and local Noto script fonts (`NotoNaskhArabic-Bold.ttf`, `NotoSerifDevanagari-Bold.ttf`, `NotoSansSharada-Regular.ttf`). Statistics keep exact 10-district Valley scopes (`6,888,475` Census 2011; `62.97%` combined Valley literacy age 7+; `615,571` NSO ASUSE 2025; `97.41%` / `6.66%` NSO CMS: Telecom 2025).
- **Offline deterministic pipeline:** Self-hosted GSAP (`assets/lib/gsap.min.js`) and locally synthesized `48 kHz` stereo audio (`assets/audio/score.wav` via `/bin/ffmpeg` `lavfi`) keep every render deterministic via `renderFrame(t)` with zero network dependencies during capture.

## Storylines Considered and Not Built

1. **Voiceover + word-by-word captions:** Skipped in favor of bold typographic beats synced to a `120 BPM` instrumental track so the reel reads cleanly both muted in website hero/social feeds and with audio enabled.
2. **Browser-chrome page walkthrough (Civic Guide, Watch & Listen, CSV export UI):** Rejected to avoid small UI screenshot clutter; condensed Kashmiri.dev's verification ethos into the single `Exam Prep Prompt Recipe` + `Verify sources / Check media / Pause first` beat in Chapter 04.
3. **Final feature grid lockup:** Avoided a multi-card summary end slate in favor of a tight 2.0-second (`16.00–18.00s`) still lockup resolving directly out of seeded pixel noise into the Hangul crest and `Kashmiri.dev` wordmark.

## Measured vs. Visually Inspected

### Visually Inspected
- Reviewed all generated HyperFrames review sheets in `.hyperframes/artifacts/snapshots/08dbf06a-e95f-4ab0-8acb-4225d1567cc1/`:
  - `review-beats.jpg` (16 key beats across `0.3s–17.0s`),
  - `review-phone.jpg` (mobile `360px` readability preview — all display titles, Perso-Arabic/Devanagari/Sharada glyphs, Valley stats, and final lockup remain legible),
  - all 7 seam sheets (`review-seam-01.jpg` through `review-seam-07.jpg`),
  - fix-pass snapshot sheet `.hyperframes/artifacts/snapshots/8cee563e-bf32-4b89-9d58-a0922fc5c8e7/contact-sheet.jpg` (`11.4s`, `14.65s`, `15.85s`),
  - and all 7 post-render decoded MP4 contact sheets (`qa/final/sheet_01.png` through `qa/final/sheet_07.png`, covering `0.00s–18.00s`).
- Confirmed zero overlapping headlines, zero clipped map edges, clean Sharada stroke rendering, intact 100-home waffle alignment, and crisp `Kashmiri.dev` end hold.

### Quantitatively Measured (Not Listened By Ear)
- **Programmatic composition check (`check --json --samples 15 --at-transitions`):** `ok: true` with `0` errors across `lint`, `runtime`, `layout`, `motion`, `contrast`, `craft`, and `audio`.
- **Kept `craft` warning (`text_below_floor`, 1 warning):** 7 elements fall below the `28px` mobile floor (`div.hud-tl.mono`, `div.hud-tr.mono`, `#chlab` at `20px`; `#ptime` at `22px` for 18s; `#ev-1`, `#ev-2`, `#ev-3` pills at `25.76px` for `0.5–1.25s`). Deliberately kept so peripheral corner HUD chrome stays understated relative to `72–140px` display copy.
- **Kept `lint` warnings (`11` warnings, `0` errors):** `composition_file_too_large` (1032 lines), `timeline_track_too_dense` (9 timed sections), and `nested_structure_needs_subcomposition` (x9), expected for the single-file `index.html` showreel architecture.
- **Audio measurement caveat:** Audio quality was **verified quantitatively via `hyperframes audio` and FFmpeg/onset RMS analysis, not heard by human/agent ears**. Measured integrated loudness (`-15.3 LUFS`), true peak (`-1.4 dBTP`), `0` clipping samples, `0` unintended silence gaps, `7.25–7.50s` pre-drop RMS dip (`-32 dB` / `-35 dB`), and `16.007s` climax peak. A human ear-check before final social publishing is still recommended to confirm subjective timbre of the synthesized santoor/percussion mix.

## Weakest Shot & Future Polish

- **Seam 5 pre-cut HUD state (`11.40s` in `review-seam-05.jpg`):** The circle flood from Chapter 03b into Chapter 04 completely fills the canvas with `#331409` at `11.40s` (`-0.1s` before the `11.50s` cut), while `#hud` remains in light-mode dark espresso text for ~3 frames before flipping off `.paper` at `11.50s`. At 30fps playback it reads as a brief dark transition blink before Ch 04 snaps in crisply at `11.50s`, so no re-render was needed; flipping `.paper` off 3 frames earlier (`11.38s`) or peaking the flood at `11.48s` would remove those 3 low-contrast HUD frames in a future polish pass.
- **Type-floor warning cleanup:** Raising `#ev-1`..`#ev-3` evidence badges from `25.76px` to `28px` and telemetry HUD text from `20–22px` to `24–28px` (or marking decorative telemetry explicitly) would bring `craft` warnings to `0`.
