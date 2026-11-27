# Verification: Kashmiri.dev Launch Showreel

All checks below were executed on the final revision (`media/launch-reel/index.html`, `media/launch-reel/assets/audio/score.wav`) and final rendered deliverable (`media/launch-reel/out/kashmiri-launch-reel.mp4`).

## 1. Deliverable Format (`ffprobe`)

- **Path:** `media/launch-reel/out/kashmiri-launch-reel.mp4`
- **Container size:** `6,704,911` bytes (`6.4 MB`)
- **Duration:** `18.000000` seconds
- **Overall bitrate:** `2,979,960` bps
- **Video stream:** `h264`, `1920×1080`, `30/1` fps (`540` frames)
- **Audio stream:** `aac`, `48000` Hz, `2` channels (stereo)

## 2. HyperFrames Pre-Render Check (`check --json --samples 15 --at-transitions`)

Artifact: `media/launch-reel/.hyperframes/artifacts/checks/6f23ba6d-af8a-4350-807e-be674df04d5f.json`  
Overall status: **`ok: true`**

| Category | Errors | Warnings | Notes |
|---|---:|---:|---|
| `lint` | `0` | `11` | `composition_file_too_large` (1032 lines), `timeline_track_too_dense` (9 timed elements), `nested_structure_needs_subcomposition` (x9) |
| `runtime` | `0` | `0` | Clean browser calibration and frame execution |
| `layout` | `0` | `0` | `0` overlaps, `0` clipping/overflow findings across transition & sampled keyframes |
| `motion` | `0` | `0` | Clean deterministic `renderFrame(t)` timeline sync |
| `contrast` | `0` | `0` | Sampled at `0s`, `3.08s`, `6.808s`, `12.86s`, `18s` — zero WCAG contrast failures |
| `craft` | `0` | `1` | Kept intentional `text_below_floor` (`28px` floor): HUD telemetry (`20–22px`) & brief Ch 01 badges (`25.76px`) |
| `audio` | `0` | `0` | `score.wav` verified cleanly |

## 3. Rendered MP4 Audio Analysis (`hyperframes audio out/kashmiri-launch-reel.mp4 --json`)

- **Duration:** `18` s · **Sample rate:** `48000` Hz · **Channels:** `2`
- **Classification:** `music` (confidence `0.9`, regularity `0.8913`, sustain `0.9806`)
- **Loudness & Headroom:**
  - Integrated loudness: **`-15.3 LUFS`**
  - Short-term max: **`-13.6 LUFS`**
  - Sample peak: **`-1.4 dB`**
  - True peak: **`-1.4 dBTP`** (cleanly below `-1.0 dBTP` ceiling)
  - Clipping: **`0`** samples (`firstAt: null`)
  - Unintended silences: **`[]`** (none)
- **Detected Envelope Moments:**
  - Onset: `0.006s`
  - Steepest transient: `15.001s`
  - Peak: `16.007s` (main resolve chime at beat 32)
  - Tail end: `17.958s`

*(Note: Audio was validated via signal telemetry above and was not listened to by human ear.)*

## 4. Beat-Grid, Hard Cuts & Luminance Profile (`analyze-reference.mjs` -> `qa/final/report.txt`)

- **Frame count:** `540 frames at 30 fps = 18.00s` (`120.00 BPM`, beat = `0.5000s`, phase `0`)
- **Detected hard cuts (s):** `3.467`, `5.500`, `7.467`, `7.533`, `9.000`, `11.333`, `14.000`, `14.500`, `15.000`, `15.267`, `15.500`, `15.767`
- **Beat alignment (nearest 0.500s / 0.250s half-beat):**
  - Exact `0 ms` beat cuts at `5.500s`, `9.000s`, `14.000s`, `14.500s`, `15.000s`, `15.500s`
  - Tight `±33 ms` (1 frame) flash/drop boundaries at `3.467s`, `7.467s`, `7.533s`
  - `+17 ms` half-beat flurry hits at `15.267s` (`15.25s` target) and `15.767s` (`15.75s` target)
- **Luminance every `0.5s` (dark/light rhythm):**
  - Ch 01 (Dark Ember): `25 26 26 26 26 26 26`
  - Ch 02 (Light Paper): `243 224 224 224`
  - Ch 02b (Dark Invert): `24 25 25 26`
  - Ch 03a (Drop Flash -> Chinar Flame): `235 80 79`
  - Ch 03b (Light Map): `221 216 214 213 213`
  - Ch 04 (Dark Canvas AI): `29 31 30 30 30`
  - Ch 05 (Flurry Cream-Gold -> Flame -> Dark): `234 37 84 30`
  - Ch 06 (Deep Ember Lockup): `23 24 24 24`
- **Pre-drop RMS dB dip (`0.25s` windows):** `... -18 -14 -32 -35 -17 -14 ...` — confirms explicit energy drop across `7.00–7.50s` immediately prior to the `7.50s` midpoint hit.

## 5. Visual & Asset Inventory

- `qa/final/sheet_01.png` – `sheet_07.png` — 6 fps contact sheets covering `0.00s–18.00s` of the rendered MP4.
- `.hyperframes/artifacts/snapshots/08dbf06a-e95f-4ab0-8acb-4225d1567cc1/` — `review-beats.jpg`, `review-phone.jpg`, `review-seam-01.jpg`..`review-seam-07.jpg`.
- Local self-hosted assets only inside `media/launch-reel/assets/`: `images/brand-icon.png`, `fonts/*.woff2` & `*.ttf`, `lib/gsap.min.js`, `audio/score.wav`.
- Workspace isolation check: no `src/`, `public/`, `package.json`, or non-`media/launch-reel/` files were modified by `@reel-launch`.
