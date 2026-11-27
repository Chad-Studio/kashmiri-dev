# SPEC — Kashmir Valley in Numbers (9:16 Vertical Short)

```text
GOAL:    Leave the viewer surprised by Kashmir Valley's scale and mobile-first internet gap, and trusting kashmiri.dev/stats as an evidence-first source.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16), 30 fps
TIME:    32 s x 30 fps = 960 frames; 120 BPM (15 frames/beat, 60 frames/bar = 2.0 s)
LOOK:    Alternating Chinar Flame worlds:
           - Light: ground #f6e9de / #fffaf6, ink #260f06, muted #6b3820, accents #bf3700 / #da4000, teal #0f6e66, amber #c77200
           - Dark:  ground #331409, card #471e0f, border #823c1d, ink #fff5ed, muted #f2cab2, accents #ff7838, teal #67e3cd
         Display: "Newsreader Variable" 600, -0.025em tracking, tabular-nums
         Body & Captions: "Source Sans 3 Variable" 600/700, 28 px minimum floor on all readable copy
         Safe box: all text & primary graphics inside y=[292, 1240], x=[120, 884] (y<840) and x=[120, 776] (y>=840)
OBJECTS: 1) Authentic 10-district Kashmir Valley SVG map (geoBoundaries 2021 shapes from src/data/district-map.ts)
         2) Kinetic tabular-nums display counters (6,888,475 · 62.97% · 615,571 · 97.41% / 6.66%)
         3) Horizontal ranking bars (Top 5 districts by NSO ASUSE 2025 unincorporated businesses)
         4) 10x10 (100-home) proportion matrix showing 97 internet vs 7 fixed Wi-Fi tiles
         5) Kashmiri.dev emblem (assets/images/brand-icon.png) arriving once on the end card
MOTION:  Enter: expo.out (counter/bars 1.2-1.4s), power4.out (cards 0.25-0.4s); blur-in 8px->0 (0.18s)
         Exit: power3.in (0.18-0.25s) or full-frame colour flood / radial iris (0.38s power2.inOut)
         Captioned lines: 0.15s opacity/8px ease-out, hard visibility kill at end
SHOTS:
  1. scene-hook       (f0-150   | 0.0-5.0s):  Light #f6e9de. Frame 0 already shows 10-district map + rolling counter -> 6,888,475 (Census 2011). Spotlights Srinagar (1,236,829), Anantnag (1,078,692), Baramulla (1,008,039) sequentially. Exits via circular #331409 ember flood.
  2. scene-literacy   (f150-360 | 5.0-12.0s): Dark #331409. 62.97% combined Valley literacy (age 7+, Census 2011); shows naive district avg 61.51% replaced by combined total, then choropleth map + Male (72.83%) vs Female (52.08%) meters + #1 Srinagar (69.41%). Exits via left-to-right #fffaf6 wipe.
  3. scene-businesses (f360-600 | 12.0-20.0s): Light #fffaf6. Counter reaches 615,571 local businesses (NSO ASUSE 2025, 10 districts). Top-5 ranking bars animate in (Srinagar 162,080 -> Baramulla 147,267 -> Budgam 87,321 -> Anantnag 36,121 -> Bandipora 34,420), then Budgam illuminates on inset map (#1 hand embroidery: 30,920 units). Exits via bottom-up #331409 flood.
  4. scene-digital    (f600-810 | 20.0-27.0s): Dark #331409. 97.41% homes with internet (NSO CMS: Telecom Jan-Mar 2025) fills 97 of 100 grid tiles, then splits to 6.66% fixed Wi-Fi (only 7 teal tiles vs 90 mobile-only orange tiles, plus 72.24% smartphone vs 13.37% computer). Exits via central radial #f6e9de iris.
  5. scene-outro      (f810-960 | 27.0-32.0s): Light #f6e9de. Kashmiri.dev emblem (brand-icon.png) scales cleanly into lockup with "Kashmir Valley in Numbers" and "kashmiri.dev/stats", holding steady 3.8s with scope footer.
  +  captions         (f0-960   | 0.0-32.0s): 8 synced plain-English caption groups at y=[1094..1234], x=[120..776].
  +  bg-music         (f0-960   | 0.0-32.0s): 120 BPM warm marimba/pulse WAV synthesized via /bin/ffmpeg (-15.5 LUFS).
BANNED:  Dark void with tiny floating items, purple/blue/neon glows, floating particles, glassmorphism cards, decorative "01/02" HUD corner tags, docked corner logo, tiny <28px text, averaged district literacy %, text in TikTok/Reels/Shorts bottom/right UI zones (y>1248 or x>780 below y=840), blank frame 0, CSS transform conflicts on GSAP targets, tweening visibility on .clip elements.
QA:      Check frames t=0.0, 1.5, 4.0, 6.5, 10.5, 14.5, 18.5, 22.0, 25.5, 30.0 plus cut seams (5.0, 12.0, 20.0, 27.0) and 360px phone contact sheet.
```
