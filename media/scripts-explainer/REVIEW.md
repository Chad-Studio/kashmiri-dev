# Scripts Explainer — Review & Verification Notes

Project: `media/scripts-explainer/`  
Output: `media/scripts-explainer/out/three-scripts-of-kashmir.mp4` (`1920×1080`, `30/1` fps, `h264` + `aac`, `45.000000s`, `3,769,194` bytes / `3.6 MB`)

## 1. Editorial & Design Choices

- **Plain English & historical scope**: Written at CEFR B1/B2 clarity with short sentences. Historical content explicitly caps at **1947** and labels every historical claim under `Established evidence`, `Scholarly debate`, or `Legend / tradition` in accordance with `kashmiri.dev` editorial standards.
- **Warm Chinar parchment + deep-ember contrast**: Uses the site's warm paper palette (`#f6e9de` / `#fffaf6`), deep charcoal ink, and Chinar accent (`#a43b32`), finishing on a deep ember (`#2d140f`) crest lockup with `#ffffff` / gold accent text and `brand-icon.png`.
- **Self-hosted & local typography**: Loads variable `Newsreader` (`--font-serif`) and `Source Sans 3` (`--font-sans`) `.woff2` fonts alongside `Noto Naskh Arabic`, `Noto Serif Devanagari`, and `Noto Sans Sharada` `.ttf` fonts so `کٲشُر`, `कॉशुर`, and `𑆑𑆾𑆯𑆶𑆫` render natively with zero fallback tofu glyphs.
- **Chronological & caption alignment (`scene-03-evidence.html`, `captions.html`)**: Orders the Scene 3 timeline strictly left-to-right chronologically — `Late 4th millennium BCE · Burzahom & Gufkral` (`#145c39` Established), `c. 6th–8th century CE · Nilamata Purana` (`#184d80` Tradition), `c. 1148–1150 CE · Rajatarangini` (`#8a4500` Scholarly debate), and `1947` (`#bf3700`) — and aligns `#cap-11`/`#cap-12` captions (`Established archaeology, inherited tradition, / and careful scholarly debate.`) to the reveal order.
- **Audio approach**: Synthesized a calm, non-intrusive acoustic-style ambient music bed (`assets/audio/ambient-bed.mp3`) locally via `/bin/ffmpeg` rather than an artificial TTS voiceover track, pairing it with synced high-contrast bottom pill captions and a persistent 5-chapter progress bar (`01 · Koshur` through `05 · Summary`). **Audio note:** Sound was verified quantitatively via `hyperframes audio --json` (not heard).

## 2. Automated Check Results (`hyperframes check --json`)

Run after final edits (`media/scripts-explainer/.hyperframes/artifacts/checks/4813f90b-0f4e-4af7-9a49-b06d6ef8b9e9.json`):
- **Overall**: `ok: true` (`0` errors, `0` warnings, `0` info across every check)
- **Lint**: `0` errors, `0` warnings (`8` files scanned)
- **Runtime**: `0` errors, `0` warnings
- **Layout & overlap**: `0` errors, `0` warnings (`0` clipping/overflow)
- **Contrast (WCAG AA)**: `92/92` passed (`0` errors, `0` warnings)
- **Craft**: `0` errors, `0` warnings (`360` motion/readability samples)
- **Audio lint**: `0` errors, `0` warnings

## 3. Rendered MP4 & Audio Telemetry

Inspected `media/scripts-explainer/out/three-scripts-of-kashmir.mp4`:
- **`ffprobe`**: `h264` (`1920×1080`, `30/1` fps) + `aac` stereo, `45.000000s` duration, `3,769,194` bytes.
- **`hyperframes audio --json`** *(measured quantitatively, not heard)*:
  - Sample rate: `48000` Hz, `2` channels, `45` s, `warnings: []`
  - Integrated loudness: `-22` LUFS (`lufsShortTermMax: -21.3` LUFS)
  - True peak / sample peak: `-12.3 dBTP` / `-12.3 dBFS`, `0` clipping events
  - Silence windows: `[0, 0.29s]` entry fade-in and `[44.605s, 45s]` tail fade-out only
- **Decoded MP4 frame inspection (`/bin/ffmpeg` stills inspected via `read_file`)**:
  - `t=1.0s` (`01 · Koshur`): Headline (`One spoken word. Three scripts.`), Perso-Arabic `کٲشُر` specimen, chapter bar, and caption pill (`Around seven million people`) render cleanly with zero overlap.
  - `t=18.5s` (`02 · Three Scripts`): Vector pen-stroke paths for `کٲشُر`, `कॉशुर`, and Sharada `𑆑𑆾𑆯𑆶𑆫` render crisply across all three cards with direction cues (`← Right to left`, `→ Left to right`, `c. 8th century CE`).
  - `t=27.0s`, `t=28.5s`, `t=31.0s` (`03 · Evidence (to 1947)`): `Timeline stops at 1947` pill, three-pill evidence legend, chronological green → blue → amber → red axis dots (`Burzahom & Gufkral` → `Nilamata Purana` → `Rajatarangini`), and synchronized `#cap-10`/`#cap-11`/`#cap-12` captions clear and unclipped.
  - `t=36.5s` (`04 · Myth Check`): Chinar-red strikethrough over `"Ashoka founded Srinagari, the first Srinagar."` with evidence note and two-source footer (`Kalhana, Rajatarangini; M. A. Stein (trans., 1900)`).
  - `t=42.0s` (`05 · Summary`): Deep ember closing card with `brand-icon.png` crest, `Clear words. Marked sources. Built for Kashmir.`, and bright chapter progress completion.

## 4. Honest Tradeoff / Weakest Beat Note

- **Scene 2 (`t=18.5s`) Sharada label stagger**: The Sharada vector pen-stroke path draws first while the printed Unicode `𑆑𑆾𑆯𑆶𑆫` label below it fades in smoothly (`~0.35` opacity at `18.5s`) before settling prior to the `21.0s` cut. This avoids distracting readers mid-stroke, though giving Scene 2 an extra second would let learners study the finished Sharada glyph slightly longer before transitioning to Scene 3.
- **No spoken narration**: Because the brief specified locally synthesized gentle ambient audio without an external TTS key, vocal storytelling relies entirely on the synchronized caption bar and animated visual hierarchy.
