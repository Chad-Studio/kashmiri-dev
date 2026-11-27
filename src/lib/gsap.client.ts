import type { gsap as GsapType } from "gsap";
import type FlipType from "gsap/Flip";
import type ScrollTriggerType from "gsap/ScrollTrigger";

export type GsapFlipTimeline = ReturnType<typeof FlipType.from>;
export type GsapFlipState = ReturnType<typeof FlipType.getState>;
export type GsapMatchMedia = ReturnType<typeof GsapType.matchMedia>;

export interface GsapClientRuntime {
  gsap: typeof GsapType;
  Flip: typeof FlipType;
  ScrollTrigger: typeof ScrollTriggerType;
  prefersReducedMotion: () => boolean;
  withMotionMedia: (
    scope: Element | object | undefined,
    setup: (reducedMotion: boolean) => void | (() => void),
  ) => GsapMatchMedia;
}

let runtimePromise: Promise<GsapClientRuntime | null> | null = null;
let pluginsRegistered = false;

/**
 * Returns true when the user's system requests reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Runs a motion-aware GSAP matchMedia context scoped to an element or ref,
 * automatically reverting and re-running if prefers-reduced-motion changes.
 */
export function withMotionMedia(
  gsap: typeof GsapType,
  scope: Element | object | undefined,
  setup: (reducedMotion: boolean) => void | (() => void),
): GsapMatchMedia {
  const mm = gsap.matchMedia(scope);
  mm.add(
    {
      all: "(min-width: 0px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => setup(Boolean(context.conditions?.reduceMotion)),
    scope,
  );
  return mm;
}

/**
 * Dynamically loads GSAP, Flip, and ScrollTrigger strictly in the browser
 * so GSAP never enters SSR or the root entry bundle. Registers plugins once.
 */
export function loadGsap(): Promise<GsapClientRuntime | null> {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }

  if (!runtimePromise) {
    runtimePromise = Promise.all([
      import("gsap"),
      import("gsap/Flip"),
      import("gsap/ScrollTrigger"),
    ])
      .then(([gsapMod, flipMod, scrollTriggerMod]) => {
        const gsap = gsapMod.gsap ?? gsapMod.default;
        const Flip =
          (flipMod as { Flip?: typeof FlipType; default: typeof FlipType }).Flip ?? flipMod.default;
        const ScrollTrigger =
          (
            scrollTriggerMod as {
              ScrollTrigger?: typeof ScrollTriggerType;
              default: typeof ScrollTriggerType;
            }
          ).ScrollTrigger ?? scrollTriggerMod.default;

        if (!pluginsRegistered) {
          gsap.registerPlugin(Flip, ScrollTrigger);
          pluginsRegistered = true;
        }

        return {
          gsap,
          Flip,
          ScrollTrigger,
          prefersReducedMotion,
          withMotionMedia: (
            scope: Element | object | undefined,
            setup: (reducedMotion: boolean) => void | (() => void),
          ) => withMotionMedia(gsap, scope, setup),
        };
      })
      .catch(() => {
        runtimePromise = null;
        return null;
      });
  }

  return runtimePromise;
}
