import { createFileRoute } from "@tanstack/react-router";
import { createClientOnlyFn } from "@tanstack/react-start";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  RotateCcw,
  Scale,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { HistorySpanVisual } from "@/components/KashmirMotifs";
import { PageIntro, SectionHeading } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { evidenceLabels, historyMyths, timeline, type EvidenceStatus } from "@/data/history";
import type { GsapClientRuntime, GsapFlipState, GsapFlipTimeline } from "@/lib/gsap.client";
import { cn } from "@/lib/utils";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const loadClientGsap = createClientOnlyFn(async (): Promise<GsapClientRuntime | null> => {
  const { loadGsap } = await import("@/lib/gsap.client");
  return loadGsap();
});

export type HistorySearch = {
  era?: string;
  evidence?: EvidenceStatus;
};

const validEraIds = new Set([
  "neolithic",
  "buddhist-kashmir",
  "nilamata",
  "kalhana",
  "karkota",
  "utpala",
  "lohara",
  "shahmir",
  "budshah",
  "chak",
  "mughal",
  "afghan",
  "sikh",
  "dogra",
]);

const evidenceOrder: readonly EvidenceStatus[] = ["established", "debated", "tradition"];

function isEvidenceStatus(value: unknown): value is EvidenceStatus {
  return value === "established" || value === "debated" || value === "tradition";
}

export const Route = createFileRoute("/history")({
  validateSearch: (search: Record<string, unknown>): HistorySearch => {
    const next: HistorySearch = {};
    if (typeof search.era === "string" && validEraIds.has(search.era)) {
      next.era = search.era;
    }
    if (isEvidenceStatus(search.evidence)) {
      next.evidence = search.evidence;
    }
    return next;
  },
  head: () => ({
    meta: [
      { title: "History of Kashmir: Evidence & Traditions | Kashmiri.dev" },
      {
        name: "description",
        content:
          "An evidence-aware timeline of Kashmir's history, separating archaeology, scholarly debate, and tradition, with common myths checked.",
      },
      { property: "og:title", content: "History of Kashmir: Evidence & Traditions | Kashmiri.dev" },
      {
        property: "og:description",
        content:
          "Explore Kashmir's past through archaeology, texts, traditions, and carefully sourced corrections.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/history" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/history" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "History of Kashmir: Evidence and Traditions",
          description:
            "A sourced timeline distinguishing established evidence, scholarly debate, and tradition.",
          inLanguage: "en",
          learningResourceType: "Timeline",
          url: "https://www.kashmiri.dev/history",
        }),
      },
    ],
  }),
  component: HistoryPage,
});

const statusConfig: Record<
  EvidenceStatus,
  { badgeClass: string; iconClass: string; icon: typeof ShieldCheck }
> = {
  established: {
    badgeClass:
      "border-evidence-established-border bg-evidence-established-bg text-evidence-established",
    iconClass: "text-evidence-established",
    icon: ShieldCheck,
  },
  debated: {
    badgeClass: "border-evidence-debated-border bg-evidence-debated-bg text-evidence-debated",
    iconClass: "text-evidence-debated",
    icon: Scale,
  },
  tradition: {
    badgeClass: "border-evidence-tradition-border bg-evidence-tradition-bg text-evidence-tradition",
    iconClass: "text-evidence-tradition",
    icon: ScrollText,
  },
};

function EvidenceBadge({ status }: { status: EvidenceStatus }) {
  const { badgeClass, icon: Icon } = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        badgeClass,
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {evidenceLabels[status]}
    </span>
  );
}

function HistoryPage() {
  const { era, evidence } = Route.useSearch();
  const navigate = Route.useNavigate();

  const dialogContentRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const gsapRuntimeRef = useRef<GsapClientRuntime | null>(null);
  const timelineSectionRef = useRef<HTMLElement>(null);
  const timelineTrackRef = useRef<HTMLDivElement>(null);
  const timelineListRef = useRef<HTMLOListElement>(null);
  const timelineProgressRef = useRef<HTMLSpanElement>(null);
  const pendingFlipStateRef = useRef<GsapFlipState | null>(null);
  const flipTimelineRef = useRef<GsapFlipTimeline | null>(null);
  const [gsapReady, setGsapReady] = useState(false);
  const [activeScrollEraId, setActiveScrollEraId] = useState<string | null>(null);
  const [copiedEraId, setCopiedEraId] = useState<string | null>(null);

  const { evidenceCounts, taggedEntryCount } = useMemo(() => {
    const counts: Record<EvidenceStatus, number> = {
      established: 0,
      debated: 0,
      tradition: 0,
    };
    let tagged = 0;
    for (const entry of timeline) {
      if (entry.status) {
        counts[entry.status] += 1;
        tagged += 1;
      }
    }
    return { evidenceCounts: counts, taggedEntryCount: tagged };
  }, []);

  const visibleTimeline = useMemo(
    () => (evidence ? timeline.filter((entry) => entry.status === evidence) : timeline),
    [evidence],
  );

  const activeIndex = useMemo(
    () => (era ? timeline.findIndex((entry) => entry.id === era) : -1),
    [era],
  );
  const active = activeIndex >= 0 ? timeline[activeIndex] : null;
  const previousEntry = activeIndex > 0 ? timeline[activeIndex - 1] : null;
  const nextEntry =
    activeIndex >= 0 && activeIndex < timeline.length - 1 ? timeline[activeIndex + 1] : null;

  useEffect(() => {
    if (active && dialogContentRef.current) {
      dialogContentRef.current.scrollTop = 0;
    }
    setCopiedEraId(null);
  }, [active]);

  useEffect(() => {
    let cancelled = false;
    void loadClientGsap().then((runtime) => {
      if (cancelled || !runtime) return;
      gsapRuntimeRef.current = runtime;
      setGsapReady(true);
    });
    return () => {
      cancelled = true;
      flipTimelineRef.current?.kill();
      flipTimelineRef.current = null;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const state = pendingFlipStateRef.current;
    const runtime = gsapRuntimeRef.current;
    const listEl = timelineListRef.current;
    pendingFlipStateRef.current = null;
    if (!state || !runtime || !listEl || runtime.prefersReducedMotion()) return;

    const targets = Array.from(listEl.querySelectorAll<HTMLElement>("[data-flip-id]"));
    if (targets.length === 0) return;

    flipTimelineRef.current?.kill();
    flipTimelineRef.current = runtime.Flip.from(state, {
      targets,
      duration: 0.42,
      ease: "power2.out",
      stagger: { each: 0.024, from: "start" },
      scale: false,
      simple: true,
      prune: true,
      onEnter: (elements) =>
        runtime.gsap.fromTo(
          elements,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            stagger: { each: 0.024, from: "start" },
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
        ),
      onComplete: () => {
        runtime.gsap.set(targets, { clearProps: "transform,opacity,visibility" });
        runtime.ScrollTrigger.refresh();
      },
    });
  }, [evidence]);

  useEffect(() => {
    if (!gsapReady) return;
    const runtime = gsapRuntimeRef.current;
    const sectionEl = timelineSectionRef.current;
    const trackEl = timelineTrackRef.current;
    const listEl = timelineListRef.current;
    if (!runtime || !sectionEl || !trackEl || !listEl) return;

    const mm = runtime.withMotionMedia(sectionEl, (reduceMotion) => {
      const progressEl = timelineProgressRef.current;
      if (progressEl) {
        if (reduceMotion) {
          runtime.gsap.set(progressEl, { scaleY: 0 });
        } else {
          runtime.gsap.fromTo(
            progressEl,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: trackEl,
                start: "top 60%",
                end: "bottom 60%",
                scrub: 0.25,
              },
            },
          );
        }
      }

      const eraItems = Array.from(listEl.querySelectorAll<HTMLElement>("[data-era-id]"));
      const allDots = Array.from(listEl.querySelectorAll<HTMLElement>("[data-era-dot]"));

      const activateEra = (eraId: string, activeDot: HTMLElement | null) => {
        setActiveScrollEraId(eraId);
        if (reduceMotion) return;
        for (const dot of allDots) {
          runtime.gsap.to(dot, {
            scale: dot === activeDot ? 1.35 : 1,
            duration: 0.22,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      };

      eraItems.forEach((item, index) => {
        const eraId = item.dataset.eraId;
        if (!eraId) return;
        const dot = item.querySelector<HTMLElement>("[data-era-dot]");

        runtime.ScrollTrigger.create({
          trigger: item,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => activateEra(eraId, dot),
          onEnterBack: () => activateEra(eraId, dot),
          onLeaveBack: () => {
            if (index === 0) {
              setActiveScrollEraId(null);
              if (!reduceMotion && dot) {
                runtime.gsap.to(dot, {
                  scale: 1,
                  duration: 0.18,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
            }
          },
        });
      });

      runtime.ScrollTrigger.refresh();
    });

    return () => {
      mm.revert();
    };
  }, [gsapReady, visibleTimeline]);

  const setEvidenceFilter = (nextEvidence?: EvidenceStatus) => {
    if (
      nextEvidence !== evidence &&
      gsapRuntimeRef.current &&
      timelineListRef.current &&
      !gsapRuntimeRef.current.prefersReducedMotion()
    ) {
      flipTimelineRef.current?.progress(1).kill();
      const items = timelineListRef.current.querySelectorAll<HTMLElement>("[data-flip-id]");
      if (items.length > 0) {
        pendingFlipStateRef.current = gsapRuntimeRef.current.Flip.getState(items);
      }
    }
    void navigate({
      search: (prev) => {
        const next: HistorySearch = {};
        if (prev.era) next.era = prev.era;
        if (nextEvidence) next.evidence = nextEvidence;
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  };

  const openEra = (id: string) => {
    if (dialogContentRef.current) {
      dialogContentRef.current.scrollTop = 0;
    }
    void navigate({
      search: (prev) => ({
        ...(prev.evidence ? { evidence: prev.evidence } : {}),
        era: id,
      }),
      replace: true,
      resetScroll: false,
    });
  };

  const closeEra = () => {
    void navigate({
      search: (prev) => (prev.evidence ? { evidence: prev.evidence } : {}),
      replace: true,
      resetScroll: false,
    });
  };

  const copyEraLink = async (id: string) => {
    const shareUrl =
      typeof window !== "undefined"
        ? new URL(`/history?era=${encodeURIComponent(id)}`, window.location.origin).toString()
        : `https://www.kashmiri.dev/history?era=${encodeURIComponent(id)}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedEraId(id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEraId(null), 1800);
    } catch {
      setCopiedEraId(null);
    }
  };

  const isCopied = active !== null && copiedEraId === active.id;
  const activeScrollEntry =
    visibleTimeline.find((entry) => entry.id === activeScrollEraId) ?? visibleTimeline[0] ?? null;
  const activeScrollIndex = activeScrollEntry
    ? visibleTimeline.findIndex((entry) => entry.id === activeScrollEntry.id)
    : -1;

  return (
    <SiteLayout>
      <PageIntro
        label="History"
        title="Kashmir's past, with the evidence in view"
        description="This timeline follows the valley from its earliest settlements to 1947. Labels show where an account rests on archaeology, where scholars disagree, and where it comes from inherited tradition."
        className="pb-6 pt-8 md:pb-8 md:pt-10"
      />

      <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <figure className="animate-plate-in isolate overflow-hidden rounded-2xl border border-border/75 bg-card">
          <img
            src="/images/editorial/history-heritage.webp"
            srcSet="/images/editorial/history-heritage-640.webp 640w, /images/editorial/history-heritage.webp 1200w"
            sizes="(min-width: 1152px) 1104px, 100vw"
            width={1200}
            height={420}
            decoding="async"
            alt="Minimalist architectural illustration of Kashmiri stone trefoil arches and wooden pavilion silhouette"
            className="editorial-plate-tone block h-auto w-full object-cover"
          />
        </figure>
      </div>

      <section aria-labelledby="evidence-key" className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 border-y border-border py-5">
            <SectionHeading
              id="evidence-key"
              title="How to read the evidence"
              description="Archaeology can test dates, settlements, and objects. Literary works preserve memory, belief, and argument, but are not simple transcripts of events. The Nilamata Purana and the Rajatarangini are essential sources whose genre and date must remain visible."
            />

            <div
              role="group"
              aria-label="Filter timeline by evidence label"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={!evidence}
                onClick={() => setEvidenceFilter(undefined)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.96] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  !evidence
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-accent/50",
                )}
              >
                <span>All eras</span>
                <span className="tabular-nums opacity-75">{timeline.length}</span>
              </button>

              {evidenceOrder.map((status) => {
                const { badgeClass, iconClass, icon: Icon } = statusConfig[status];
                const isSelected = evidence === status;
                const showSemanticTint = !evidence || isSelected;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setEvidenceFilter(isSelected ? undefined : status)}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.96] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      showSemanticTint
                        ? badgeClass
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                      isSelected && "ring-2 ring-ring ring-offset-2 ring-offset-background",
                    )}
                  >
                    <Icon
                      className={cn("size-3.5 shrink-0", !showSemanticTint && iconClass)}
                      aria-hidden="true"
                    />
                    <span>{evidenceLabels[status]}</span>
                    <span className="tabular-nums opacity-75">{evidenceCounts[status]}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p aria-live="polite" className="text-sm text-muted-foreground">
                {evidence
                  ? `Showing ${visibleTimeline.length} of ${timeline.length} eras marked "${evidenceLabels[evidence]}". Later eras below are not tagged individually.`
                  : `Showing all ${timeline.length} eras (${taggedEntryCount} early eras carry an evidence label).`}
              </p>
              {evidence && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setEvidenceFilter(undefined)}
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Show all eras
                </Button>
              )}
            </div>

            <HistorySpanVisual entries={timeline} activeEvidence={evidence} onSelectEra={openEra} />
          </div>
        </Reveal>
      </section>

      <section
        ref={timelineSectionRef}
        aria-label="Historical timeline"
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6"
      >
        {activeScrollEntry ? (
          <div className="sticky top-[4.25rem] z-20 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/80 bg-card/95 px-3.5 py-2.5 text-xs backdrop-blur-sm">
            <div className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "size-2 shrink-0 rounded-full transition-colors duration-200",
                  activeScrollEraId ? "bg-primary ring-4 ring-primary/20" : "bg-primary/60",
                )}
              />
              <p className="truncate">
                <span className="font-serif text-sm font-semibold text-foreground">
                  {activeScrollEntry.era}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-muted-foreground/60">
                  ·
                </span>
                <span className="tabular-nums font-medium text-primary">
                  {activeScrollEntry.years}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {visibleTimeline.map((entry, index) => {
                const isCurrent = activeScrollEntry.id === entry.id;
                const isVisited = activeScrollIndex >= 0 && index < activeScrollIndex;
                return (
                  <span
                    key={entry.id}
                    data-progress-dot={entry.id}
                    className={cn(
                      "block size-1.5 rounded-full transition-[transform,background-color,box-shadow] duration-200 motion-reduce:transition-none",
                      isCurrent
                        ? "scale-150 bg-primary ring-2 ring-primary/30"
                        : isVisited
                          ? "bg-primary/65"
                          : "bg-border",
                    )}
                  />
                );
              })}
            </div>
          </div>
        ) : null}

        <Reveal>
          <div ref={timelineTrackRef} className="relative ms-2 border-s border-border sm:ms-4">
            <span
              ref={timelineProgressRef}
              aria-hidden="true"
              className="pointer-events-none absolute -start-px bottom-0 top-0 w-0.5 origin-top scale-y-0 rounded-full bg-primary/80"
            />
            <ol ref={timelineListRef} className="relative flex flex-col">
              {visibleTimeline.map((entry) => {
                const isScrollActive = activeScrollEraId === entry.id;
                return (
                  <li
                    key={entry.id}
                    id={`era-${entry.id}`}
                    data-flip-id={entry.id}
                    data-era-id={entry.id}
                    className="relative ps-6 sm:ps-8"
                  >
                    <span
                      aria-hidden="true"
                      data-era-dot={entry.id}
                      className={cn(
                        "absolute -start-[7.5px] top-7 size-3.5 rounded-full border-2 border-background transition-[background-color,box-shadow] duration-200 motion-reduce:transition-none",
                        isScrollActive ? "bg-primary ring-4 ring-primary/25" : "bg-primary/65",
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => openEra(entry.id)}
                      className={cn(
                        "group -mx-3 block w-[calc(100%+1.5rem)] rounded-xl border-t px-3 py-6 text-left transition-colors duration-200 hover:bg-card/85 active:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        isScrollActive ? "border-primary/40 bg-card/55" : "border-border/80",
                      )}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h2
                          className={cn(
                            "font-serif text-xl transition-colors duration-150 group-hover:text-primary sm:text-2xl",
                            isScrollActive ? "text-primary" : "text-foreground",
                          )}
                        >
                          {entry.era}
                        </h2>
                        <span className="inline-flex items-center gap-2 tabular-nums text-xs font-semibold text-primary sm:text-sm">
                          {entry.years}
                          <ArrowRight
                            className="size-4 shrink-0 text-primary/75 transition-[color,transform] duration-150 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      {entry.status && (
                        <div className="mt-2.5">
                          <EvidenceBadge status={entry.status} />
                        </div>
                      )}
                      <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {entry.fact}
                      </p>
                    </button>
                  </li>
                );
              })}
              {!evidence && (
                <li data-flip-id="post-1947" className="relative ps-6 sm:ps-8">
                  <span
                    aria-hidden="true"
                    className="absolute -start-[7.5px] top-7 size-3.5 rounded-full border-2 border-background bg-muted-foreground/45"
                  />
                  <div className="border-y border-dashed border-border/80 py-6">
                    <h2 className="font-serif text-xl text-foreground">
                      Modern history (after 1947)
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                      This timeline currently ends in 1947. We hope to cover later history in a
                      future update.
                    </p>
                  </div>
                </li>
              )}
            </ol>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="myths-heading" className="border-y border-border bg-muted/40">
        <Reveal className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <SectionHeading
            id="myths-heading"
            title="Common myths, checked"
            description="Some familiar stories come from tradition rather than firm historical evidence. Here is what the available research can and cannot tell us about them."
          />
          <div className="mt-8 grid md:grid-cols-2 md:gap-x-8">
            {historyMyths.map((item) => (
              <article key={item.myth} className="border-t border-border py-6">
                <EvidenceBadge status={item.status} />
                <h3 className="mt-4 font-serif text-xl text-foreground">Myth: {item.myth}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  <span className="font-semibold text-foreground">What the evidence says: </span>
                  {item.correction}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Source: </span>
                  {item.source}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <ReadingTrail
        items={[
          {
            to: "/people",
            title: "People & crafts",
            description:
              "Meet Kashmiri poets, mystics, and traditional crafts connected to these eras.",
          },
          {
            to: "/stats",
            title: "Kashmir in numbers",
            description:
              "Explore the 10-district Valley map, Census 2011 counts, and 2023–25 NSO surveys.",
          },
        ]}
      />

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && closeEra()}>
        <DialogContent
          ref={dialogContentRef}
          className="max-h-[85vh] max-w-xl overflow-y-auto overscroll-contain"
        >
          {active && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  {active.status && <EvidenceBadge status={active.status} />}
                  <DialogDescription className="tabular-nums font-semibold text-primary">
                    {active.years}
                  </DialogDescription>
                </div>
                <DialogTitle className="font-serif text-2xl">{active.era}</DialogTitle>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void copyEraLink(active.id)}
                    aria-live="polite"
                  >
                    {isCopied ? (
                      <>
                        <Check className="size-3.5" aria-hidden="true" />
                        Link copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        Copy link
                      </>
                    )}
                  </Button>
                  <span className="tabular-nums text-xs text-muted-foreground">
                    Era {activeIndex + 1} of {timeline.length}
                  </span>
                </div>
              </DialogHeader>

              <div className="flex flex-col gap-4 text-sm">
                <p className="font-semibold leading-relaxed text-foreground">{active.summary}</p>
                <div className="flex flex-col gap-3">
                  {active.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed text-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {active.developments.length > 0 && (
                  <div>
                    <h3 className="mb-1 font-serif text-base text-foreground">In this age</h3>
                    <ul className="flex list-disc flex-col gap-1 pl-5 text-muted-foreground">
                      {active.developments.map((development) => (
                        <li key={development}>{development}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {active.spotlight && (
                  <div className="rounded-lg border border-primary/20 bg-primary/10 p-4">
                    <h3 className="mb-1 font-serif text-base text-foreground">
                      {active.spotlight.title}
                    </h3>
                    <p className="leading-relaxed text-foreground/90">{active.spotlight.body}</p>
                  </div>
                )}
                {active.people.length > 0 && (
                  <div>
                    <h3 className="mb-1 font-serif text-base text-foreground">Notable people</h3>
                    <ul className="flex list-disc flex-col gap-1 pl-5 text-muted-foreground">
                      {active.people.map((person) => (
                        <li key={person.name}>
                          <span className="font-semibold text-foreground">{person.name}:</span>{" "}
                          {person.note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <h3 className="mb-1 font-serif text-base text-foreground">Sources</h3>
                  <ul className="flex list-disc flex-col gap-1 break-words pl-5 text-muted-foreground">
                    {active.sources.map((source) => (
                      <li key={source}>{source}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!previousEntry}
                  onClick={() => previousEntry && openEra(previousEntry.id)}
                  aria-label={
                    previousEntry ? `Previous era: ${previousEntry.era}` : "No previous era"
                  }
                  className="justify-start sm:max-w-[48%]"
                >
                  <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {previousEntry ? `Previous: ${previousEntry.era}` : "Previous era"}
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!nextEntry}
                  onClick={() => nextEntry && openEra(nextEntry.id)}
                  aria-label={nextEntry ? `Next era: ${nextEntry.era}` : "No next era"}
                  className="justify-end sm:max-w-[48%]"
                >
                  <span className="truncate">
                    {nextEntry ? `Next: ${nextEntry.era}` : "Next era"}
                  </span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
