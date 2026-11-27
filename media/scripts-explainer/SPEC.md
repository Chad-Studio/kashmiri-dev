GOAL:    Viewer understands how Kashmiri (Koshur) spans three scripts and how historical evidence separates established archaeology, scholarly debate, and inherited tradition up to 1947.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    45 s x 30 fps = 1350 frames; chapter cues at 0s, 7s, 21s, 33s, 40s (45s total)
LOOK:    ground #f6e9de (sunlit peach paper) with #fffaf6 crisp cream stages and #331409/#fffaf6 dark caption scrim;
         ink #260f06 (primary text) and #6b3820 (secondary ink);
         primary accent #bf3700 (Chinar Flame, rationed for hero focus, active chapter marker, progress fill);
         semantic evidence inks: #145c39 Established, #8a4500 Debated, #184d80 Tradition (each paired with bespoke SVG badge);
         display face Newsreader Variable (500/600, 64–96 px, -0.025em); body face Source Sans 3 Variable (400/600, 32–42 px);
         script faces Noto Naskh Arabic (کٲشُر), Noto Serif Devanagari (कॉशुर), Noto Sans Sharada + SVG calligraphy paths;
         subtle hairline dividers 1.5 px #e0c1aa, rounded corners 16 px.
OBJECTS: Pir Panjal mountain contour, Hangul brand crest (brand-icon.png), stroke-drawn calligraphic scripts (Perso-Arabic, Devanagari, Sharada),
         chronological evidence line (3000 BCE -> 1947 CE), strike-through myth card, top chapter progress bar, synced bottom caption lane (y=860..972).
MOTION:  enter: power4.out (9–15 frames), move/camera: power2.inOut (12–18 frames), stroke draw: power2.inOut (36–54 frames),
         progress fill: linear across 0..45s, exit: power2.in (6–9 frames), caption hard kill via tl.set at end.
SHOTS:
  - 0000..0210 (0.0–7.0s)   scene-01-hook: Grounded question ("One spoken language. Three writing systems.") with Koshur crest, ~7M speakers, Pir Panjal contour draw.
  - 0210..0630 (7.0–21.0s)  scene-02-scripts: Sequential stroke-drawn script reveals on one architectural stage — Perso-Arabic (کٲشُر RTL, 7.3–11.8s), Devanagari (कॉशुर LTR, 11.8–16.3s), Sharada SVG calligraphy (c. 8th c., 16.3–20.8s).
  - 0630..0990 (21.0–33.0s) scene-03-evidence: Chronological span 3000 BCE -> 1947 CE + Evidence Visual Legend (Established / Debated / Tradition) populated step by step with Burzahom, Nilamata Purana, and Kalhana.
  - 0990..1200 (33.0–40.0s) scene-04-myth-check: Worked example myth turned over ("Ashoka founded Srinagari" struck through -> replaced with Rajatarangini vs archaeology check).
  - 1200..1350 (40.0–45.0s) scene-05-closing: Calm 1-line summary ("Clear words. Marked sources. Built for Kashmir."), brand crest, kashmiri.dev, 2.5s final hold.
BANNED:  black/navy void, glow/neon/particles, mesh/purple gradients, 3 identical cards dropped at once,
         repeating the spoken caption word-for-word on titles, sliding/floating loops on landed titles, text < 28 px, history claims after 1947.
QA:      Check 0.5s (frame 0 visible, no blank), 9.5s (Perso-Arabic stroke drawn), 14.0s (Devanagari stroke drawn), 18.5s (Sharada stroke drawn),
         25.0s & 31.0s (Evidence legend & 1947 cap clear), 36.5s (myth strike-through clear), 43.0s (closing hold), and caption zone clear of overlaps.
