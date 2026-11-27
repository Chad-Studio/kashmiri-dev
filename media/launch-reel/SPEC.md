# SPEC: Kashmiri.dev Motion Showreel

GOAL:    Viewer recognizes Kashmiri.dev as a calm, authoritative, sourced learning room for Kashmir's history, language, Valley statistics, and safe AI tools.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps, H.264 MP4 (`out/kashmiri-launch-reel.mp4`).
TIME:    18.00 s x 30 fps = 540 frames; 120.00 BPM, beat = 0.500 s = 15 frames (36 beats).
LOOK:    Light ground #f6e9de (card #fffaf6, ink #260f06, primary #bf3700, flame #da4000, held climax #fff3bf);
         Dark ground #240d06 / #331409 (surface #471e0f, ink #fff5ed, flame #ff7838);
         Display face: Newsreader Variable 72–140 px (-0.03em tracking) + italic emphasis;
         Body/UI face: Source Sans 3 Variable 28–38 px; Machine/HUD: JetBrains Mono 18–22 px (0.18–0.20em tracking);
         Medium: Editorial print + cartographic ink + digital tool telemetry, 3.5% deterministic grain, 6% radial vignette, dot grid on dark frames.
OBJECTS: Chinar Flame leaf spark, Hangul crest (brand-icon.png), 3000 BCE–1947 timeline ruler, Koshur 3-script specimen + selection box, 10-district Kashmir Valley SVG map, 9-node AI lattice + prompt recipe card.
MOTION:  Arrival: expo.out / power4.out (0.3–0.5s); Physics fall: power2.in; rise: power2.out; squash: scaleX 1.38 / scaleY 0.65 (3f) -> elastic.out(1, 0.5);
         Camera/Flood: power2.inOut (0.4s); Exit/Push: power3.in (0.25–0.3s);
         All frame-by-frame particles, noise, telemetry, and HUD driven deterministically in renderFrame(t).
BANNED:  Purple/blue gradients, glassmorphism cards, neon glow orbs, unseeded Math.random(), background-clip: text, CSS transforms on GSAP targets, three-cards-in-a-row filler, post-1947 history claims, political commentary.
QA:      `check --json` (0 errors), `snapshot --review` (review-beats.jpg, review-seams, review-phone.jpg), `audio` (-14 LUFS target, <= -1 dBTP, pre-drop dip at 7.25–7.50s), `ffprobe` (1920x1080, 30fps, 18.00s).
