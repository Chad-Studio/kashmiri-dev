GOAL:    Viewer recognizes Kashmiri.dev as a calm, verified, ad-free reading room and visits kashmiri.dev.
OUTPUT:  HyperFrames, 1920x1080, 30 fps
TIME:    26.0 s x 30 fps = 780 frames; warm 80 BPM pulse (0.75 s per beat)
LOOK:    Light ground #f6e9de with top radial #da4000 glow at 14%, card #fffaf6, ink #260f06, accent #bf3700;
         Dark showcase ground #331409, card #471e0f, chrome #240d06, ink #fff5ed, accent #ff7838;
         Display face Newsreader Variable (500/600, -0.025em tracking); body face Source Sans 3 Variable (400/600);
         Medium: Crisp 1440x950 live web captures inside a rounded-2xl (20px) warm browser window with 52px top chrome bar and soft ambient contact shadow (0 28px 68px rgba(38,15,6,0.16)).
OBJECTS: 6 live 1440x950 website captures (/, /history, /language, /stats light, /stats dark, /learn-ai),
         a crisp 52px vector pointer cursor with click compression, a lower-third editorial callout bar with 4px Chinar rule,
         and the 512px RGBA Hangul crest (brand-icon.png) in the closing lockup.
MOTION:  Entrances: expo.out / power3.out (14-20 frames); Camera zooms & scrolls: power2.inOut (36-60 frames);
         Exits: power3.in (8-10 frames, ~45% shorter than entrances); Iris theme flood: circle() at 0.55s power2.inOut.
         All readable lower-third text >= 28px (eyebrow 28px uppercase, headline 36px Newsreader) inside 80% title-safe margins.
SHOTS:
  0-138f   (0.0-4.6s)   scene-1-home:     / landing browser settles + scrolls gently; callout "A calm digital reading room for Kashmir"; cursor clicks History -> click-1 at 4.13s
  138-276f (4.6-9.2s)   scene-2-history:  /history whip-in + zoom toward evidence timeline & scroll; callout "Evidence, debate, and tradition to 1947"; cursor clicks Language -> click-2 at 8.83s
  276-414f (9.2-13.8s)  scene-3-language: /language slide-in + pan across 3 scripts & scroll to vocabulary; callout "Three scripts, common words, everyday phrases"; cursor clicks Stats -> click-1 at 13.43s
  414-582f (13.8-19.4s) scene-4-stats:    /stats light zooms to 10-district map -> cursor clicks Moon toggle at 16.40s (click-theme at 16.41s) -> 0.55s radial iris into /stats dark mode + map pan
  582-690f (19.4-23.0s) scene-5-ai:       /learn-ai upward reveal + scroll to study prompts -> cursor clicks Copy prompt at 21.20s (click-2 at 21.23s) -> "Copied" confirmation pill
  690-780f (23.0-26.0s) scene-6-cta:      Browser recedes cleanly -> Hangul crest (brand-icon.png) + "kashmiri.dev" + "Free to read, no ads or tracking" held 2.2s+
BANNED:  Dark neon void with floating thumbnails, sub-28px readable text, corner-docked logos, glow/particle clutter,
         uniform fade-up on every card, static frozen screenshots, invented UI controls not on Kashmiri.dev.
QA:      Check frames at 0.3s, 2.3s, 4.1s, 6.8s, 11.5s, 15.2s, 16.7s (mid-iris), 18.2s (dark), 21.4s (copied), 24.8s (CTA), plus all cut seams and 360px phone review sheet.
