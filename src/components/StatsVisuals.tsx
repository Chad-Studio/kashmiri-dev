import { createClientOnlyFn } from "@tanstack/react-start";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowUp,
  ArrowUpDown,
  ArrowUpRight,
  Check,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";

import { SectionHeading } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  districtStats,
  formatCount,
  formatDistrictMetric,
  formatRate,
  getDistrictMetricUnit,
  getDistrictMetricValue,
  getFemaleLiteracyRate,
  getFemaleWorkerShare,
  getLiteracyRate,
  getMaleLiteracyRate,
  isRateMetric,
  mapMetrics,
  statsSources,
  valleyHundredLenses,
  valleySummary,
  type IndicatorVisual,
  type MapMetric,
  type VisualTone,
} from "@/data/stats";
import type { GsapClientRuntime, GsapFlipState, GsapFlipTimeline } from "@/lib/gsap.client";
import { cn } from "@/lib/utils";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const loadClientGsap = createClientOnlyFn(async (): Promise<GsapClientRuntime | null> => {
  const { loadGsap } = await import("@/lib/gsap.client");
  return loadGsap();
});

export type DistrictExplorerView = "chart" | "compare" | "table";

const toneBgClass: Record<VisualTone | "muted", string> = {
  primary: "bg-chart-1",
  teal: "bg-chart-2",
  amber: "bg-chart-3",
  sage: "bg-chart-4",
  muted: "bg-muted-foreground/25",
};

const controlClass =
  "min-h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function IndicatorMicroVisual({ visual }: { visual: IndicatorVisual }) {
  if (visual.kind === "meter") {
    const primaryScale = Math.min(1, Math.max(0.02, visual.value / 100));
    if (visual.compareValue !== undefined) {
      const secondaryScale = Math.min(1, Math.max(0.02, visual.compareValue / 100));
      return (
        <div className="space-y-2 pt-1" aria-hidden="true">
          <div>
            {visual.label ? (
              <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>{visual.label}</span>
              </div>
            ) : null}
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full w-full origin-left rounded-full bg-chart-1 transition-transform duration-300 ease-out motion-reduce:transition-none"
                style={{ transform: `scaleX(${primaryScale})` }}
              />
            </div>
          </div>
          <div>
            {visual.compareLabel ? (
              <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>{visual.compareLabel}</span>
              </div>
            ) : null}
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full w-full origin-left rounded-full bg-chart-2 transition-transform duration-300 ease-out motion-reduce:transition-none"
                style={{ transform: `scaleX(${secondaryScale})` }}
              />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="pt-1" aria-hidden="true">
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full w-full origin-left rounded-full bg-chart-1 transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `scaleX(${primaryScale})` }}
          />
        </div>
        {visual.label ? (
          <p className="mt-1.5 text-xs text-muted-foreground">{visual.label}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="pt-1" aria-hidden="true">
      <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-muted">
        {visual.items.map((segment) => (
          <div
            key={segment.label}
            className={cn(
              "h-full first:rounded-l-full last:rounded-r-full",
              toneBgClass[segment.tone],
            )}
            style={{ width: `${Math.max(2, segment.value)}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
        {visual.items.map((segment) => (
          <span key={segment.label} className="inline-flex items-center gap-1.5">
            <span className={cn("size-2 rounded-full", toneBgClass[segment.tone])} />
            <span>
              {segment.label}{" "}
              <span className="font-medium tabular-nums text-foreground">
                {segment.value.toFixed(1)}%
              </span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export interface ValleyHundredSectionProps {
  lensId?: string;
  onSelectLens?: (lensId: string) => void;
}

export function ValleyHundredSection({
  lensId: controlledLensId,
  onSelectLens,
}: ValleyHundredSectionProps = {}) {
  const [internalLensId, setInternalLensId] = useState(valleyHundredLenses[0].id);
  const lensId = controlledLensId ?? internalLensId;
  const [pinnedSegment, setPinnedSegment] = useState<number | null>(null);
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);
  const activeSegment = hoveredSegment ?? pinnedSegment;

  const lens = valleyHundredLenses.find((item) => item.id === lensId) ?? valleyHundredLenses[0];
  const source = statsSources[lens.sourceId];

  useEffect(() => {
    setPinnedSegment(null);
    setHoveredSegment(null);
  }, [lens.id]);

  const cells = useMemo(() => {
    const list: {
      index: number;
      segmentIndex: number;
      label: string;
      tone: VisualTone | "muted";
    }[] = [];
    lens.segments.forEach((segment, segmentIndex) => {
      for (let count = 0; count < segment.dots; count += 1) {
        list.push({
          index: list.length,
          segmentIndex,
          label: segment.label,
          tone: segment.tone,
        });
      }
    });
    return list.slice(0, 100);
  }, [lens]);

  return (
    <section
      id="hundred"
      aria-labelledby="hundred-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-14 sm:px-6"
    >
      <Reveal>
        <SectionHeading
          id="hundred-heading"
          title="If Kashmir Valley were 100…"
          description="Large totals are easier to picture on a human scale. Each square below stands for 1 out of 100 homes, adult workers, or local small businesses."
        />

        <div className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div
            role="group"
            aria-label="Choose a 100-unit lens"
            className="flex flex-wrap gap-2 border-b border-border pb-4"
          >
            {valleyHundredLenses.map((item) => {
              const isSelected = item.id === lens.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    if (onSelectLens) {
                      onSelectLens(item.id);
                    } else {
                      setInternalLensId(item.id);
                    }
                    setPinnedSegment(null);
                    setHoveredSegment(null);
                  }}
                  className={cn(
                    "min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid items-center gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-10">
            <div className="mx-auto w-full max-w-[310px]">
              <div
                aria-hidden="true"
                className="grid aspect-square grid-cols-10 gap-1.5 rounded-xl border border-border bg-muted/30 p-3 sm:gap-2 sm:p-3.5"
              >
                {cells.map((cell) => {
                  const isDimmed = activeSegment !== null && activeSegment !== cell.segmentIndex;
                  return (
                    <span
                      key={`${lens.id}-${cell.index}`}
                      title={cell.label}
                      className={cn(
                        "block transition-opacity duration-150",
                        isDimmed ? "opacity-20" : "opacity-100",
                      )}
                    >
                      <span
                        className={cn(
                          "waffle-cell-in block size-full rounded-[4px]",
                          toneBgClass[cell.tone],
                        )}
                        style={{
                          animationDelay: `${((cell.index % 10) + Math.floor(cell.index / 10)) * 12}ms`,
                        }}
                      />
                    </span>
                  );
                })}
              </div>
              <p aria-live="polite" className="mt-2 text-center text-xs text-muted-foreground">
                {pinnedSegment !== null ? (
                  <>
                    Pinned:{" "}
                    <span className="font-semibold text-foreground">
                      {lens.segments[pinnedSegment]?.label}
                    </span>{" "}
                    (tap again to clear)
                  </>
                ) : (
                  "10 × 10 grid = 100 units (tap a group to pin)"
                )}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
                  Kashmir Valley
                </span>
                <span className="font-medium tabular-nums text-muted-foreground">
                  {lens.period} · {source.shortTitle}
                </span>
              </div>
              <h3 className="mt-2 font-serif text-2xl text-foreground sm:text-3xl">{lens.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{lens.subtitle}</p>

              <ul className="mt-4 space-y-2">
                {lens.segments.map((segment, index) => {
                  const isPinned = pinnedSegment === index;
                  const isHighlighted = activeSegment === index;
                  return (
                    <li key={segment.label}>
                      <button
                        type="button"
                        aria-pressed={isPinned}
                        onClick={() =>
                          setPinnedSegment((current) => (current === index ? null : index))
                        }
                        onMouseEnter={() => setHoveredSegment(index)}
                        onMouseLeave={() => setHoveredSegment(null)}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isHighlighted
                            ? "border-primary bg-accent/60"
                            : isPinned
                              ? "border-primary/50 bg-accent/30"
                              : "border-border bg-background hover:bg-muted/50",
                        )}
                      >
                        <span className="flex flex-wrap items-center gap-2">
                          <span
                            className={cn("size-3 shrink-0 rounded-sm", toneBgClass[segment.tone])}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold text-foreground">
                            {segment.label}
                          </span>
                          {isPinned ? (
                            <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                              Pinned
                            </span>
                          ) : null}
                        </span>
                        <span className="shrink-0 text-right tabular-nums">
                          <span className="font-serif text-lg font-semibold text-foreground">
                            {segment.dots}
                          </span>
                          <span className="text-xs text-muted-foreground"> / 100 </span>
                          <span className="ml-1 text-xs text-muted-foreground">
                            ({segment.exactPercent.toFixed(2)}%)
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-4 rounded-lg border border-border bg-muted/30 p-3.5 text-sm leading-relaxed text-muted-foreground">
                {lens.takeaway}{" "}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {source.shortTitle}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

type TableSortField =
  | "population"
  | "literacy"
  | "maleLiteracy"
  | "femaleLiteracy"
  | "establishments"
  | "workers"
  | "name";

function formatComparisonDifference(
  row: { a: number; b: number; kind: "count" | "rate" },
  nameA: string,
  nameB: string,
): string {
  if (Math.abs(row.a - row.b) < 0.005) {
    return "Same value";
  }
  const leader = row.a > row.b ? nameA : nameB;
  const high = Math.max(row.a, row.b);
  const low = Math.min(row.a, row.b);
  if (row.kind === "rate") {
    return `${leader} +${(high - low).toFixed(1)} pts`;
  }
  const diffLabel = formatCount(Math.round(high - low));
  if (low > 0 && high / low >= 1.25) {
    return `${leader} +${diffLabel} (${(high / low).toFixed(1)}×)`;
  }
  return `${leader} +${diffLabel}`;
}

export interface DistrictExplorerTabsProps {
  view: DistrictExplorerView;
  onChangeView: (view: DistrictExplorerView) => void;
  selectedId: string;
  onSelectDistrict: (id: string) => void;
  compareId: string;
  onSelectCompareDistrict: (id: string) => void;
  metric: MapMetric;
  onSelectMetric: (metric: MapMetric) => void;
  onDownloadCsv: () => void;
  chartMode?: "metric" | "literacyGap";
  onChangeChartMode?: (mode: "metric" | "literacyGap") => void;
  onSwapDistricts?: () => void;
  captureRankFlipRef?: RefObject<(() => void) | null>;
}

export function DistrictExplorerTabs({
  view,
  onChangeView,
  selectedId,
  onSelectDistrict,
  compareId,
  onSelectCompareDistrict,
  metric,
  onSelectMetric,
  onDownloadCsv,
  chartMode: controlledChartMode,
  onChangeChartMode,
  onSwapDistricts,
  captureRankFlipRef,
}: DistrictExplorerTabsProps) {
  const [internalChartMode, setInternalChartMode] = useState<"metric" | "literacyGap">("metric");
  const chartMode = controlledChartMode ?? internalChartMode;
  const prevMetricRef = useRef(metric);
  const prevChartModeRef = useRef(chartMode);
  const [sortField, setSortField] = useState<TableSortField>("population");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [csvDownloaded, setCsvDownloaded] = useState(false);
  const csvTimerRef = useRef<number | null>(null);
  const gsapRuntimeRef = useRef<GsapClientRuntime | null>(null);
  const rankingListRef = useRef<HTMLOListElement>(null);
  const literacyGapListRef = useRef<HTMLDivElement>(null);
  const tableBodyRef = useRef<HTMLTableSectionElement>(null);
  const pendingRankFlipRef = useRef<GsapFlipState | null>(null);
  const pendingTableFlipRef = useRef<GsapFlipState | null>(null);
  const rankFlipTimelineRef = useRef<GsapFlipTimeline | null>(null);
  const tableFlipTimelineRef = useRef<GsapFlipTimeline | null>(null);

  useEffect(() => {
    let cancelled = false;
    void loadClientGsap().then((runtime) => {
      if (cancelled || !runtime) return;
      gsapRuntimeRef.current = runtime;
    });
    return () => {
      cancelled = true;
      rankFlipTimelineRef.current?.kill();
      tableFlipTimelineRef.current?.kill();
    };
  }, []);

  const captureRankingFlipState = useCallback(() => {
    const runtime = gsapRuntimeRef.current;
    const listEl = rankingListRef.current;
    if (!runtime || !listEl || runtime.prefersReducedMotion()) return;
    rankFlipTimelineRef.current?.progress(1).kill();
    const items = listEl.querySelectorAll<HTMLElement>("[data-flip-id]");
    if (items.length > 0) {
      pendingRankFlipRef.current = runtime.Flip.getState(items);
    }
  }, []);

  useEffect(() => {
    if (!captureRankFlipRef) return;
    captureRankFlipRef.current = captureRankingFlipState;
    return () => {
      captureRankFlipRef.current = null;
    };
  }, [captureRankFlipRef, captureRankingFlipState]);

  useEffect(() => {
    if (prevMetricRef.current !== metric) {
      prevMetricRef.current = metric;
      if (metric !== "districts" && controlledChartMode === undefined) {
        setInternalChartMode("metric");
      }
    }
  }, [metric, controlledChartMode]);

  useEffect(() => {
    return () => {
      if (csvTimerRef.current !== null) {
        window.clearTimeout(csvTimerRef.current);
      }
    };
  }, []);

  const handleDownloadCsv = () => {
    onDownloadCsv();
    setCsvDownloaded(true);
    if (csvTimerRef.current !== null) {
      window.clearTimeout(csvTimerRef.current);
    }
    csvTimerRef.current = window.setTimeout(() => {
      setCsvDownloaded(false);
      csvTimerRef.current = null;
    }, 2000);
  };

  const effectiveChartMetric: Exclude<MapMetric, "districts"> =
    metric === "districts" ? "establishments" : metric;

  const rankedDistricts = useMemo(() => {
    return [...districtStats]
      .map((district) => {
        const value = getDistrictMetricValue(district, effectiveChartMetric);
        return {
          id: district.id,
          name: district.name,
          value: Number(value.toFixed(2)),
          formatted: formatDistrictMetric(value, effectiveChartMetric),
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [effectiveChartMetric]);

  const literacyGapDistricts = useMemo(() => {
    return [...districtStats]
      .map((district) => {
        const male = getMaleLiteracyRate(district);
        const female = getFemaleLiteracyRate(district);
        return {
          id: district.id,
          name: district.name,
          male,
          female,
          gap: male - female,
        };
      })
      .sort((a, b) => a.gap - b.gap);
  }, []);

  const districtA = districtStats.find((d) => d.id === selectedId) ?? districtStats[9];
  const districtB =
    districtStats.find((d) => d.id === compareId) ??
    districtStats.find((d) => d.id !== districtA.id) ??
    districtStats[0];

  const comparisonRows = useMemo(
    () => [
      {
        label: "Population",
        period: "Census 2011",
        kind: "count" as const,
        a: districtA.population,
        b: districtB.population,
        format: formatCount,
        max: Math.max(...districtStats.map((d) => d.population)),
        valleyText: `Valley total: ${formatCount(valleySummary.population)}`,
      },
      {
        label: "Overall literacy (age 7+)",
        period: "Census 2011",
        kind: "rate" as const,
        a: getLiteracyRate(districtA),
        b: getLiteracyRate(districtB),
        format: formatRate,
        max: 100,
        valleyText: `Valley rate: ${formatRate(valleySummary.literacy)}`,
      },
      {
        label: "Female literacy (age 7+)",
        period: "Census 2011",
        kind: "rate" as const,
        a: getFemaleLiteracyRate(districtA),
        b: getFemaleLiteracyRate(districtB),
        format: formatRate,
        max: 100,
        valleyText: `Valley rate: ${formatRate(valleySummary.femaleLiteracy)}`,
      },
      {
        label: "Local unincorporated businesses",
        period: "ASUSE 2025",
        kind: "count" as const,
        a: districtA.establishments,
        b: districtB.establishments,
        format: formatCount,
        max: Math.max(...districtStats.map((d) => d.establishments)),
        valleyText: `Valley total: ${formatCount(valleySummary.establishments)}`,
      },
      {
        label: "Hand-embroidery workshops",
        period: "ASUSE 2025",
        kind: "count" as const,
        a: districtA.handEmbroideryEstablishments,
        b: districtB.handEmbroideryEstablishments,
        format: formatCount,
        max: Math.max(...districtStats.map((d) => d.handEmbroideryEstablishments)),
        valleyText: `Valley total: ${formatCount(valleySummary.handEmbroideryEstablishments)}`,
      },
      {
        label: "Women’s share of business workers",
        period: "ASUSE 2025",
        kind: "rate" as const,
        a: getFemaleWorkerShare(districtA),
        b: getFemaleWorkerShare(districtB),
        format: formatRate,
        max: Math.max(
          50,
          Math.ceil(Math.max(...districtStats.map((d) => getFemaleWorkerShare(d))) / 10) * 10,
        ),
        valleyText: `Valley share: ${formatRate(valleySummary.femaleWorkerShare)}`,
      },
    ],
    [districtA, districtB],
  );

  const maxPopulation = useMemo(() => Math.max(...districtStats.map((d) => d.population)), []);
  const maxBusinesses = useMemo(() => Math.max(...districtStats.map((d) => d.establishments)), []);

  const sortedDistricts = useMemo(() => {
    return [...districtStats].sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "literacy":
          comparison = getLiteracyRate(a) - getLiteracyRate(b);
          break;
        case "maleLiteracy":
          comparison = getMaleLiteracyRate(a) - getMaleLiteracyRate(b);
          break;
        case "femaleLiteracy":
          comparison = getFemaleLiteracyRate(a) - getFemaleLiteracyRate(b);
          break;
        case "establishments":
          comparison = a.establishments - b.establishments;
          break;
        case "workers":
          comparison = a.establishmentWorkers - b.establishmentWorkers;
          break;
        default:
          comparison = a.population - b.population;
      }
      return sortDir === "asc" ? comparison : -comparison;
    });
  }, [sortField, sortDir]);

  const toggleSort = (field: TableSortField) => {
    const runtime = gsapRuntimeRef.current;
    const tbodyEl = tableBodyRef.current;
    if (runtime && tbodyEl && !runtime.prefersReducedMotion()) {
      tableFlipTimelineRef.current?.progress(1).kill();
      const rows = tbodyEl.querySelectorAll<HTMLElement>("tr[data-flip-id]");
      if (rows.length > 0) {
        pendingTableFlipRef.current = runtime.Flip.getState(rows);
      }
    }
    if (sortField === field) {
      setSortDir((current) => (current === "desc" ? "asc" : "desc"));
    } else {
      setSortField(field);
      setSortDir(field === "name" ? "asc" : "desc");
    }
  };

  const getAriaSort = (field: TableSortField): "ascending" | "descending" | "none" => {
    if (sortField !== field) return "none";
    return sortDir === "asc" ? "ascending" : "descending";
  };

  const renderSortIcon = (field: TableSortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
    ) : (
      <ArrowDown className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
    );
  };

  const numericMetrics = mapMetrics.filter(
    (
      item,
    ): item is {
      id: Exclude<MapMetric, "districts">;
      label: string;
      period?: string;
      lang: "en";
    } => item.id !== "districts",
  );

  const rankSelectValue = chartMode === "literacyGap" ? "literacyGap" : effectiveChartMetric;
  const rankScaleMax = isRateMetric(effectiveChartMetric)
    ? 100
    : Math.max(...rankedDistricts.map((entry) => entry.value), 1);

  useIsomorphicLayoutEffect(() => {
    const prevMode = prevChartModeRef.current;
    prevChartModeRef.current = chartMode;

    const flipState = pendingRankFlipRef.current;
    pendingRankFlipRef.current = null;
    const runtime = gsapRuntimeRef.current;
    if (!runtime || view !== "chart" || runtime.prefersReducedMotion()) return;

    if (chartMode === "metric" && rankingListRef.current) {
      const targets = Array.from(
        rankingListRef.current.querySelectorAll<HTMLElement>("[data-flip-id]"),
      );
      if (targets.length === 0) return;

      if (flipState && prevMode === "metric") {
        rankFlipTimelineRef.current?.kill();
        rankFlipTimelineRef.current = runtime.Flip.from(flipState, {
          targets,
          duration: 0.42,
          ease: "power2.out",
          stagger: { each: 0.02, from: "start" },
          scale: false,
          simple: true,
          clearProps: "transform",
        });
      } else if (prevMode === "literacyGap") {
        runtime.gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.28,
            stagger: { each: 0.018, from: "start" },
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity,visibility",
          },
        );
      }
    } else if (
      chartMode === "literacyGap" &&
      prevMode !== "literacyGap" &&
      literacyGapListRef.current
    ) {
      const rows = Array.from(literacyGapListRef.current.children);
      if (rows.length === 0) return;
      runtime.gsap.fromTo(
        rows,
        { autoAlpha: 0, y: 8 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.28,
          stagger: { each: 0.018, from: "start" },
          ease: "power2.out",
          overwrite: "auto",
          clearProps: "transform,opacity,visibility",
        },
      );
    }
  }, [effectiveChartMetric, chartMode, view]);

  useIsomorphicLayoutEffect(() => {
    const flipState = pendingTableFlipRef.current;
    pendingTableFlipRef.current = null;
    const runtime = gsapRuntimeRef.current;
    const tbodyEl = tableBodyRef.current;
    if (!flipState || !runtime || !tbodyEl || view !== "table" || runtime.prefersReducedMotion()) {
      return;
    }

    const rows = Array.from(tbodyEl.querySelectorAll<HTMLElement>("tr[data-flip-id]"));
    if (rows.length === 0) return;

    tableFlipTimelineRef.current?.kill();
    tableFlipTimelineRef.current = runtime.Flip.from(flipState, {
      targets: rows,
      duration: 0.36,
      ease: "power2.out",
      stagger: { each: 0.014, from: "start" },
      scale: false,
      simple: true,
      clearProps: "transform",
    });
  }, [sortField, sortDir, view]);

  return (
    <section
      aria-labelledby="district-explorer-heading"
      className="mx-auto max-w-6xl px-4 pb-14 sm:px-6"
    >
      <Reveal>
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <Tabs
            value={view}
            onValueChange={(next) => onChangeView(next as DistrictExplorerView)}
            className="w-full"
          >
            <div className="flex flex-col gap-4 border-b border-border pb-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 id="district-explorer-heading" className="font-serif text-2xl text-foreground">
                  Compare the ten districts
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Rank all ten districts visually, compare any two side by side, or download the
                  CSV.
                </p>
              </div>
              <TabsList className="grid h-auto w-full grid-cols-3 gap-1 p-1 sm:inline-flex sm:w-auto">
                <TabsTrigger value="chart" className="min-h-9 px-3 py-1.5 text-xs sm:text-sm">
                  Visual ranking
                </TabsTrigger>
                <TabsTrigger value="compare" className="min-h-9 px-3 py-1.5 text-xs sm:text-sm">
                  Compare 2
                </TabsTrigger>
                <TabsTrigger value="table" className="min-h-9 px-3 py-1.5 text-xs sm:text-sm">
                  Table & CSV
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="chart" className="mt-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">
                  {chartMode === "metric" ? (
                    <>
                      Showing{" "}
                      <span className="font-semibold text-foreground">
                        {getDistrictMetricUnit(effectiveChartMetric)}
                      </span>
                      . Click any row to select it on the map above (
                      <span className="font-semibold text-primary">{districtA.name}</span>{" "}
                      highlighted).
                    </>
                  ) : (
                    <>
                      Sorted from smallest to widest gap (Census 2011, age 7+). Click a row to
                      select on the map above.
                    </>
                  )}
                </p>

                <div className="flex shrink-0 items-center gap-2">
                  <label
                    htmlFor="district-rank-metric"
                    className="text-xs font-semibold text-foreground"
                  >
                    Rank by
                  </label>
                  <select
                    id="district-rank-metric"
                    value={rankSelectValue}
                    onChange={(event) => {
                      const next = event.target.value;
                      if (next === "literacyGap") {
                        pendingRankFlipRef.current = null;
                        if (onChangeChartMode) {
                          onChangeChartMode("literacyGap");
                        } else {
                          setInternalChartMode("literacyGap");
                        }
                      } else {
                        captureRankingFlipState();
                        if (!onChangeChartMode) {
                          setInternalChartMode("metric");
                        }
                        onSelectMetric(next as MapMetric);
                      }
                    }}
                    className={cn(controlClass, "min-h-9 py-1.5 text-xs font-semibold sm:text-sm")}
                  >
                    {numericMetrics.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label} {item.period ? `(${item.period})` : ""}
                      </option>
                    ))}
                    <option value="literacyGap">Male–female literacy gap (2011)</option>
                  </select>
                </div>
              </div>

              {chartMode === "metric" ? (
                <ol
                  ref={rankingListRef}
                  className="mt-4 space-y-1.5"
                  aria-label="Ten districts ranked by selected metric"
                >
                  {rankedDistricts.map((entry, index) => {
                    const isSelected = entry.id === selectedId;
                    const barScale = Math.min(1, Math.max(0.02, entry.value / rankScaleMax));
                    return (
                      <li key={entry.id} data-flip-id={entry.id}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => onSelectDistrict(entry.id)}
                          className={cn(
                            "grid min-h-10 w-full cursor-pointer grid-cols-[1.5rem_4.75rem_minmax(0,1fr)_4.5rem] items-center gap-2 rounded-lg border px-3 py-2.5 text-left transition-[border-color,background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-[2rem_6.5rem_minmax(0,1fr)_5.5rem] sm:gap-3",
                            isSelected
                              ? "border-primary bg-primary/5"
                              : "border-border/70 bg-background hover:border-border hover:bg-muted/40",
                          )}
                        >
                          <span
                            className={cn(
                              "text-xs font-semibold tabular-nums",
                              isSelected ? "text-primary" : "text-muted-foreground",
                            )}
                          >
                            #{index + 1}
                          </span>
                          <span
                            className={cn(
                              "truncate text-xs font-semibold sm:text-sm",
                              isSelected ? "text-primary" : "text-foreground",
                            )}
                          >
                            {entry.name}
                          </span>
                          <span
                            className="block h-3 overflow-hidden rounded-full bg-muted sm:h-3.5"
                            aria-hidden="true"
                          >
                            <span
                              className={cn(
                                "block h-full w-full origin-left rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none",
                                isSelected ? "bg-chart-1" : "bg-chart-2/85",
                              )}
                              style={{ transform: `scaleX(${barScale})` }}
                            />
                          </span>
                          <span className="text-right text-xs font-semibold tabular-nums text-foreground sm:text-sm">
                            {entry.formatted}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <div className="mt-4">
                  <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <span className="size-2.5 rounded-full bg-chart-1" aria-hidden="true" />
                      Female literacy
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <span className="size-2.5 rounded-full bg-chart-2" aria-hidden="true" />
                      Male literacy
                    </span>
                  </div>
                  <div ref={literacyGapListRef} className="space-y-1.5">
                    {literacyGapDistricts.map((row) => {
                      const isSelected = row.id === selectedId;
                      return (
                        <button
                          key={row.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => onSelectDistrict(row.id)}
                          className={cn(
                            "grid w-full cursor-pointer grid-cols-[5.5rem_minmax(0,1fr)_5.5rem] items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-[7rem_minmax(0,1fr)_8.5rem]",
                            isSelected
                              ? "border-primary bg-primary/5"
                              : "border-border/70 bg-background hover:bg-muted/40",
                          )}
                        >
                          <span
                            className={cn(
                              "truncate text-xs font-semibold sm:text-sm",
                              isSelected ? "text-primary" : "text-foreground",
                            )}
                          >
                            {row.name}
                          </span>
                          <span
                            className="relative block h-3 rounded-full bg-muted"
                            aria-hidden="true"
                          >
                            <span
                              className="absolute top-1 h-1 rounded-full bg-foreground/35"
                              style={{
                                left: `${row.female}%`,
                                width: `${Math.max(1, row.male - row.female)}%`,
                              }}
                            />
                            <span
                              className="absolute top-0.5 size-2 -translate-x-1/2 rounded-full bg-chart-1 ring-2 ring-background"
                              style={{ left: `${row.female}%` }}
                            />
                            <span
                              className="absolute top-0.5 size-2 -translate-x-1/2 rounded-full bg-chart-2 ring-2 ring-background"
                              style={{ left: `${row.male}%` }}
                            />
                          </span>
                          <span className="text-right text-xs tabular-nums text-muted-foreground">
                            <span className="font-semibold text-foreground">
                              {row.gap.toFixed(1)} pts
                            </span>
                            <span className="hidden sm:inline">
                              {" "}
                              ({row.female.toFixed(0)}–{row.male.toFixed(0)}%)
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="compare" className="mt-5">
              <div className="grid gap-3 rounded-xl border border-border bg-muted/30 p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                <div>
                  <label
                    htmlFor="compare-district-a"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary"
                  >
                    <span className="size-2.5 rounded-full bg-chart-1" aria-hidden="true" />
                    District A (selected on map)
                  </label>
                  <select
                    id="compare-district-a"
                    value={districtA.id}
                    onChange={(event) => onSelectDistrict(event.target.value)}
                    className={cn(controlClass, "mt-1.5 w-full font-semibold")}
                  >
                    {districtStats.map((district) => (
                      <option key={district.id} value={district.id}>
                        {district.id === districtB.id
                          ? `${district.name} (swap with B)`
                          : district.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onSwapDistricts) {
                      onSwapDistricts();
                    } else {
                      const prevA = districtA.id;
                      onSelectDistrict(districtB.id);
                      onSelectCompareDistrict(prevA);
                    }
                  }}
                  aria-label="Swap compared districts"
                  className={cn(
                    controlClass,
                    "inline-flex cursor-pointer items-center justify-center gap-1.5 font-semibold hover:bg-accent",
                  )}
                >
                  <ArrowLeftRight className="size-4" aria-hidden="true" />
                  <span className="sm:sr-only">Swap</span>
                </button>

                <div>
                  <label
                    htmlFor="compare-district-b"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-foreground"
                  >
                    <span className="size-2.5 rounded-full bg-chart-2" aria-hidden="true" />
                    District B
                  </label>
                  <select
                    id="compare-district-b"
                    value={districtB.id}
                    onChange={(event) => onSelectCompareDistrict(event.target.value)}
                    className={cn(controlClass, "mt-1.5 w-full font-semibold")}
                  >
                    {districtStats.map((district) => (
                      <option key={district.id} value={district.id}>
                        {district.id === districtA.id
                          ? `${district.name} (swap with A)`
                          : district.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {comparisonRows.map((row) => {
                  const scaleA = Math.min(1, Math.max(0.02, row.a / row.max));
                  const scaleB = Math.min(1, Math.max(0.02, row.b / row.max));
                  const differenceText = formatComparisonDifference(
                    row,
                    districtA.name,
                    districtB.name,
                  );
                  return (
                    <div
                      key={row.label}
                      className="rounded-lg border border-border bg-background p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-sm font-semibold text-foreground">{row.label}</h4>
                        <span className="text-xs text-muted-foreground">{row.period}</span>
                      </div>

                      <div className="mt-3 space-y-2.5">
                        <div>
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="font-medium text-foreground">{districtA.name}</span>
                            <span className="font-serif text-base font-semibold tabular-nums text-foreground">
                              {row.format(row.a)}
                            </span>
                          </div>
                          <div
                            className="mt-1 h-2 overflow-hidden rounded-full bg-muted"
                            aria-hidden="true"
                          >
                            <div
                              className="h-full w-full origin-left rounded-full bg-chart-1 transition-transform duration-300 ease-out motion-reduce:transition-none"
                              style={{ transform: `scaleX(${scaleA})` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="font-medium text-foreground">{districtB.name}</span>
                            <span className="font-serif text-base font-semibold tabular-nums text-foreground">
                              {row.format(row.b)}
                            </span>
                          </div>
                          <div
                            className="mt-1 h-2 overflow-hidden rounded-full bg-muted"
                            aria-hidden="true"
                          >
                            <div
                              className="h-full w-full origin-left rounded-full bg-chart-2 transition-transform duration-300 ease-out motion-reduce:transition-none"
                              style={{ transform: `scaleX(${scaleB})` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2 text-xs">
                        <span className="text-muted-foreground">{row.valleyText}</span>
                        <span className="font-semibold tabular-nums text-primary">
                          {differenceText}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="table" className="mt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground">
                  Click any column header to sort, or select a district to highlight it on the map.
                </p>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className={cn(
                    controlClass,
                    "inline-flex min-h-9 cursor-pointer items-center justify-center gap-2 py-1.5 text-xs font-semibold transition-[border-color,background-color,color,transform] duration-150 hover:bg-accent active:scale-[0.97] motion-reduce:transform-none sm:text-sm",
                    csvDownloaded && "border-primary/50 text-primary",
                  )}
                >
                  <span
                    aria-live="polite"
                    aria-atomic="true"
                    className="inline-flex items-center gap-2"
                  >
                    {csvDownloaded ? (
                      <>
                        <Check className="size-4 text-primary" aria-hidden="true" />
                        <span>CSV downloaded</span>
                      </>
                    ) : (
                      <>
                        <ArrowDownToLine className="size-4" aria-hidden="true" />
                        <span>Download CSV</span>
                      </>
                    )}
                  </span>
                </button>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-border bg-card">
                <div
                  role="region"
                  aria-label="District statistics table; scroll horizontally on small screens"
                  tabIndex={0}
                  className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <table className="w-full min-w-[780px] text-sm">
                    <caption className="sr-only">
                      Population and age 7+ literacy from Census 2011 alongside unincorporated
                      establishments and workers from NSO ASUSE 2025 across the ten Kashmir Valley
                      districts.
                    </caption>
                    <thead className="border-b border-border bg-muted/50">
                      <tr>
                        <th
                          scope="col"
                          aria-sort={getAriaSort("name")}
                          className="sticky left-0 z-10 border-r border-border/60 bg-muted px-4 py-3.5 text-left font-semibold"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("name")}
                            className={cn(
                              "inline-flex cursor-pointer items-center gap-1 rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              sortField === "name" && "text-primary",
                            )}
                          >
                            District
                            {renderSortIcon("name")}
                          </button>
                        </th>
                        <th
                          scope="col"
                          aria-sort={getAriaSort("population")}
                          className="px-4 py-3.5 text-right font-semibold"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("population")}
                            className={cn(
                              "inline-flex cursor-pointer items-center justify-end gap-1 rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              sortField === "population" && "text-primary",
                            )}
                          >
                            Population, 2011
                            {renderSortIcon("population")}
                          </button>
                        </th>
                        <th
                          scope="col"
                          aria-sort={getAriaSort("literacy")}
                          className="px-4 py-3.5 text-right font-semibold"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("literacy")}
                            className={cn(
                              "inline-flex cursor-pointer items-center justify-end gap-1 rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              sortField === "literacy" && "text-primary",
                            )}
                          >
                            Literacy, 7+ (2011)
                            {renderSortIcon("literacy")}
                          </button>
                        </th>
                        <th
                          scope="col"
                          aria-sort={getAriaSort("maleLiteracy")}
                          className="px-4 py-3.5 text-right font-semibold"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("maleLiteracy")}
                            className={cn(
                              "inline-flex cursor-pointer items-center justify-end gap-1 rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              sortField === "maleLiteracy" && "text-primary",
                            )}
                          >
                            Male, 7+
                            {renderSortIcon("maleLiteracy")}
                          </button>
                        </th>
                        <th
                          scope="col"
                          aria-sort={getAriaSort("femaleLiteracy")}
                          className="px-4 py-3.5 text-right font-semibold"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("femaleLiteracy")}
                            className={cn(
                              "inline-flex cursor-pointer items-center justify-end gap-1 rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              sortField === "femaleLiteracy" && "text-primary",
                            )}
                          >
                            Female, 7+
                            {renderSortIcon("femaleLiteracy")}
                          </button>
                        </th>
                        <th
                          scope="col"
                          aria-sort={getAriaSort("establishments")}
                          className="px-4 py-3.5 text-right font-semibold"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("establishments")}
                            className={cn(
                              "inline-flex cursor-pointer items-center justify-end gap-1 rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              sortField === "establishments" && "text-primary",
                            )}
                          >
                            Businesses, 2025
                            {renderSortIcon("establishments")}
                          </button>
                        </th>
                        <th
                          scope="col"
                          aria-sort={getAriaSort("workers")}
                          className="px-4 py-3.5 text-right font-semibold"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("workers")}
                            className={cn(
                              "inline-flex cursor-pointer items-center justify-end gap-1 rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              sortField === "workers" && "text-primary",
                            )}
                          >
                            Workers, 2025
                            {renderSortIcon("workers")}
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody ref={tableBodyRef} className="divide-y divide-border">
                      {sortedDistricts.map((district) => {
                        const isSelected = district.id === selectedId;
                        const literacy = getLiteracyRate(district);
                        return (
                          <tr
                            key={district.id}
                            data-flip-id={district.id}
                            onClick={() => onSelectDistrict(district.id)}
                            className={cn(
                              "cursor-pointer transition-colors hover:bg-muted/40",
                              isSelected && "bg-primary/5",
                            )}
                          >
                            <th
                              scope="row"
                              className={cn(
                                "sticky left-0 z-10 border-r border-border/60 px-2 py-1.5 text-left font-semibold",
                                isSelected ? "bg-accent text-primary" : "bg-card text-foreground",
                              )}
                            >
                              <button
                                type="button"
                                aria-pressed={isSelected}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  onSelectDistrict(district.id);
                                }}
                                className={cn(
                                  "inline-flex min-h-9 w-full cursor-pointer items-center rounded-md px-2 py-1.5 text-left font-semibold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                  isSelected ? "text-primary" : "text-foreground",
                                )}
                              >
                                {district.name}
                              </button>
                            </th>
                            <td className="px-4 py-3.5 text-right tabular-nums text-foreground">
                              <div>{formatCount(district.population)}</div>
                              <div
                                className="ml-auto mt-1 h-1 w-20 overflow-hidden rounded-full bg-muted"
                                aria-hidden="true"
                              >
                                <div
                                  className="h-full w-full origin-left rounded-full bg-chart-1/75 transition-transform duration-300 ease-out motion-reduce:transition-none"
                                  style={{
                                    transform: `scaleX(${Math.min(1, Math.max(0.02, district.population / maxPopulation))})`,
                                  }}
                                />
                              </div>
                            </td>
                            <td className="px-4 py-3.5 text-right tabular-nums text-foreground">
                              <div>{formatRate(literacy)}</div>
                              <div
                                className="ml-auto mt-1 h-1 w-16 overflow-hidden rounded-full bg-muted"
                                aria-hidden="true"
                              >
                                <div
                                  className="h-full w-full origin-left rounded-full bg-chart-2/80 transition-transform duration-300 ease-out motion-reduce:transition-none"
                                  style={{
                                    transform: `scaleX(${Math.min(1, Math.max(0.02, literacy / 100))})`,
                                  }}
                                />
                              </div>
                            </td>
                            <td className="px-4 py-3.5 text-right tabular-nums text-muted-foreground">
                              {formatRate(getMaleLiteracyRate(district))}
                            </td>
                            <td className="px-4 py-3.5 text-right tabular-nums text-muted-foreground">
                              {formatRate(getFemaleLiteracyRate(district))}
                            </td>
                            <td className="px-4 py-3.5 text-right tabular-nums text-foreground">
                              <div>{formatCount(district.establishments)}</div>
                              <div
                                className="ml-auto mt-1 h-1 w-20 overflow-hidden rounded-full bg-muted"
                                aria-hidden="true"
                              >
                                <div
                                  className="h-full w-full origin-left rounded-full bg-chart-1/75 transition-transform duration-300 ease-out motion-reduce:transition-none"
                                  style={{
                                    transform: `scaleX(${Math.min(1, Math.max(0.02, district.establishments / maxBusinesses))})`,
                                  }}
                                />
                              </div>
                            </td>
                            <td className="px-4 py-3.5 text-right tabular-nums text-muted-foreground">
                              {formatCount(district.establishmentWorkers)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot className="border-t-2 border-border bg-muted/40">
                      <tr>
                        <th
                          scope="row"
                          className="sticky left-0 z-10 border-r border-border/60 bg-muted px-4 py-4 text-left font-semibold"
                        >
                          Kashmir Valley
                        </th>
                        <td className="px-4 py-4 text-right font-semibold tabular-nums">
                          {formatCount(valleySummary.population)}
                        </td>
                        <td className="px-4 py-4 text-right font-semibold tabular-nums">
                          {formatRate(valleySummary.literacy)}
                        </td>
                        <td className="px-4 py-4 text-right font-semibold tabular-nums">
                          {formatRate(valleySummary.maleLiteracy)}
                        </td>
                        <td className="px-4 py-4 text-right font-semibold tabular-nums">
                          {formatRate(valleySummary.femaleLiteracy)}
                        </td>
                        <td className="px-4 py-4 text-right font-semibold tabular-nums">
                          {formatCount(valleySummary.establishments)}
                        </td>
                        <td className="px-4 py-4 text-right font-semibold tabular-nums">
                          {formatCount(valleySummary.establishmentWorkers)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-card to-transparent lg:hidden"
                />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                The Kashmir Valley row always covers all ten districts: literacy uses combined
                counts aged 7+ rather than averaging district rates, and 2025 business figures sum
                weighted estimates across all ten districts.{" "}
                <a
                  href={statsSources.census.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Census 2011
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                <span aria-hidden="true">·</span>{" "}
                <a
                  href={statsSources.asuse.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  NSO ASUSE 2025
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </Reveal>
    </section>
  );
}
