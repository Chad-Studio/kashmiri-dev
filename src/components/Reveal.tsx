import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  as?: "div" | "section" | "article";
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Reveal({ children, className, delayMs, as = "div" }: RevealProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const setElementRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = elementRef.current;
    if (!el) return;
    if (el.dataset.reveal === "visible") return;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;

    // Leave anything already near or above the initial fold immediately visible for LCP.
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.94) {
      return;
    }

    const clampedDelay = Math.min(Math.max(delayMs ?? 0, 0), 200);
    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      (entries) => {
        const shouldReveal = entries.some(
          (entry) =>
            entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.94,
        );
        if (!shouldReveal) return;

        if (clampedDelay > 0) {
          el.style.transitionDelay = `${clampedDelay}ms`;
        }
        el.dataset.reveal = "visible";
        observer.disconnect();
      },
      { threshold: 0.06, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delayMs]);

  const Tag = as;

  return (
    <Tag ref={setElementRef} className={className}>
      {children}
    </Tag>
  );
}

export interface AnimatedNumberProps {
  value: number;
  format: (n: number) => string;
  durationMs?: number;
  className?: string;
}

export function AnimatedNumber({
  value,
  format,
  durationMs = 260,
  className,
}: AnimatedNumberProps) {
  const [displayed, setDisplayed] = useState<number>(value);
  const displayedRef = useRef<number>(value);
  const prevTargetRef = useRef<number>(value);

  useEffect(() => {
    if (Object.is(prevTargetRef.current, value)) {
      return;
    }

    const from = displayedRef.current;
    prevTargetRef.current = value;

    if (
      typeof window === "undefined" ||
      durationMs <= 0 ||
      prefersReducedMotion() ||
      !Number.isFinite(from) ||
      !Number.isFinite(value) ||
      from === value
    ) {
      displayedRef.current = value;
      setDisplayed(value);
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = progress >= 1 ? value : from + (value - from) * eased;

      displayedRef.current = nextValue;
      setDisplayed(nextValue);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return <span className={cn("tabular-nums", className)}>{format(displayed)}</span>;
}
