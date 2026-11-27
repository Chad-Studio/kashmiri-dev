import { createFileRoute } from "@tanstack/react-router";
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
import { useEffect, useMemo, useRef, useState } from "react";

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
import { cn } from "@/lib/utils";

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
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const setEvidenceFilter = (nextEvidence?: EvidenceStatus) => {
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

      <section aria-label="Historical timeline" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <Reveal>
          <ol className="relative ms-2 flex flex-col border-s border-border sm:ms-4">
            {visibleTimeline.map((entry) => (
              <li key={entry.id} id={`era-${entry.id}`} className="relative ps-6 sm:ps-8">
                <span
                  aria-hidden="true"
                  className="absolute -start-[7.5px] top-7 size-3.5 rounded-full border-2 border-background bg-primary"
                />
                <button
                  type="button"
                  onClick={() => openEra(entry.id)}
                  className="group -mx-3 block w-[calc(100%+1.5rem)] rounded-xl border-t border-border/80 px-3 py-6 text-left transition-colors duration-200 hover:bg-card/85 active:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h2 className="font-serif text-xl text-foreground transition-colors duration-150 group-hover:text-primary sm:text-2xl">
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
            ))}
            {!evidence && (
              <li className="relative ps-6 sm:ps-8">
                <span
                  aria-hidden="true"
                  className="absolute -start-[7.5px] top-7 size-3.5 rounded-full border-2 border-background bg-muted-foreground/45"
                />
                <div className="border-y border-dashed border-border/80 py-6">
                  <h2 className="font-serif text-xl text-foreground">
                    Modern history (after 1947)
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    This timeline currently ends in 1947. We hope to cover later history in a future
                    update.
                  </p>
                </div>
              </li>
            )}
          </ol>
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
