import { createFileRoute } from "@tanstack/react-router";
import { createClientOnlyFn } from "@tanstack/react-start";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  GraduationCap,
  Home,
  Search,
  Sprout,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { DistrictMap } from "@/components/DistrictMap";
import { PageIntro, SectionHeading } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { SiteLayout } from "@/components/SiteLayout";
import {
  DistrictExplorerTabs,
  IndicatorMicroVisual,
  ValleyHundredSection,
  type DistrictExplorerView,
} from "@/components/StatsVisuals";
import {
  districtStats,
  findDistrictBySlug,
  formatCount,
  formatRate,
  formatStatistic,
  getDistrictSlug,
  getFemaleLiteracyRate,
  getFemaleWorkerShare,
  getLiteracyRate,
  getMaleLiteracyRate,
  getManufacturingShare,
  statsAreas,
  statsCategories,
  statsIndicators,
  statsReviewedDate,
  statsSources,
  valleyHundredLenses,
  valleySummary,
  type MapMetric,
  type StatsArea,
  type StatsCategory,
  type StatsIndicator,
} from "@/data/stats";
import type { GsapClientRuntime } from "@/lib/gsap.client";
import { cn } from "@/lib/utils";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const loadClientGsap = createClientOnlyFn(async (): Promise<GsapClientRuntime | null> => {
  const { loadGsap } = await import("@/lib/gsap.client");
  return loadGsap();
});

const pageDescription =
  "Explore Kashmir statistics on population, literacy, schools, work, local businesses, household spending, and digital access, with a 10-district map, human-scale visuals, and original sources.";

const statsPageUrl = "https://www.kashmiri.dev/stats";
const statsReviewedIsoDate = "2026-11-13";
const statsSourceUrls = [
  "https://www.geoboundaries.org/api/current/gbOpen/IND/ADM2/",
  "https://censusindia.gov.in/nada/index.php/catalog/6191",
  "https://microdata.gov.in/NADA/index.php/catalog/284",
  "https://microdata.gov.in/NADA/index.php/catalog/293",
  "https://microdata.gov.in/NADA/index.php/catalog/237",
  "https://microdata.gov.in/NADA/index.php/catalog/239",
  "https://ecostatjk.nic.in/pdf/publications/digeststat/Digest%20of%20Statistics%202024-251.pdf",
  "https://ecostatjk.nic.in/pdf/publications/ecosurvey/Economic%20Survey%202025-26_webCopy.pdf",
  "https://jkplanning.gov.in/profile.html",
];

export type StatsSearch = {
  district?: string;
  compare?: string;
  metric?: MapMetric;
  view?: DistrictExplorerView;
  rankMode?: "literacyGap";
  lens?: string;
  topic?: StatsCategory | "all";
  area?: StatsArea;
  q?: string;
};

const validDistrictSlugs = new Set([
  "anantnag",
  "bandipora",
  "baramulla",
  "budgam",
  "ganderbal",
  "kulgam",
  "kupwara",
  "pulwama",
  "shopian",
  "srinagar",
  "001",
  "002",
  "008",
  "009",
  "010",
  "011",
  "012",
  "013",
  "014",
  "015",
]);
const validMetrics = new Set<MapMetric>([
  "districts",
  "population",
  "literacy",
  "establishments",
  "embroidery",
  "womenWorkers",
]);
const validViews = new Set<DistrictExplorerView>(["chart", "compare", "table"]);
const validLenses = new Set(["internet", "workers", "businesses", "cooking"]);
const validTopics = new Set<StatsCategory>([
  "population",
  "literacy",
  "education",
  "work",
  "economy",
  "households",
  "digital",
]);
const validAreas = new Set<StatsArea>(["valley", "jk"]);

function normalizeValidDistrictSlug(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const normalized = value.trim().toLowerCase();
  return validDistrictSlugs.has(normalized) ? normalized : undefined;
}

function validateStatsSearch(search: Record<string, unknown>): StatsSearch {
  const result: StatsSearch = {};
  const district = normalizeValidDistrictSlug(search.district);
  if (district) {
    result.district = district;
  }
  const compare = normalizeValidDistrictSlug(search.compare);
  if (compare) {
    result.compare = compare;
  }
  if (typeof search.metric === "string" && validMetrics.has(search.metric as MapMetric)) {
    result.metric = search.metric as MapMetric;
  }
  if (typeof search.view === "string" && validViews.has(search.view as DistrictExplorerView)) {
    result.view = search.view as DistrictExplorerView;
  }
  if (search.rankMode === "literacyGap") {
    result.rankMode = "literacyGap";
  }
  if (typeof search.lens === "string" && validLenses.has(search.lens)) {
    result.lens = search.lens;
  }
  if (
    search.topic === "all" ||
    (typeof search.topic === "string" && validTopics.has(search.topic as StatsCategory))
  ) {
    result.topic = search.topic as StatsCategory | "all";
  }
  if (typeof search.area === "string" && validAreas.has(search.area as StatsArea)) {
    result.area = search.area as StatsArea;
  }
  if (typeof search.q === "string" && search.q.trim().length > 0) {
    result.q = search.q.slice(0, 80);
  }
  return result;
}

export const Route = createFileRoute("/stats")({
  validateSearch: validateStatsSearch,
  head: () => ({
    meta: [
      { title: "Kashmir Statistics: Population, Work, Economy & Digital Access | Kashmiri.dev" },
      { name: "description", content: pageDescription },
      { property: "og:title", content: "Kashmir, in numbers | Kashmiri.dev" },
      { property: "og:description", content: pageDescription },
      { property: "og:url", content: statsPageUrl },
      { name: "twitter:title", content: "Kashmir, in numbers | Kashmiri.dev" },
      { name: "twitter:description", content: pageDescription },
    ],
    links: [{ rel: "canonical", href: statsPageUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Kashmir, in numbers",
          description: pageDescription,
          url: statsPageUrl,
          inLanguage: "en",
          dateModified: statsReviewedIsoDate,
          isBasedOn: statsSourceUrls,
        }),
      },
    ],
  }),
  component: StatsPage,
});

const categoryIcons: Record<StatsCategory, typeof Users> = {
  population: Users,
  literacy: BookOpen,
  education: GraduationCap,
  work: Briefcase,
  economy: Sprout,
  households: Home,
  digital: Wifi,
};

const categorySummaries: Record<StatsCategory, string> = {
  population: "Census 2011 counts across the ten Kashmir Valley districts.",
  literacy: "Age 7+ reading and writing rates from Census 2011.",
  education: "School counts across Jammu & Kashmir from the 2025–26 Economic Survey.",
  work: "Adult employment, women’s work, and job types from NSO PLFS & ASUSE 2025.",
  economy: "Small businesses, hand embroidery, orchards, and J&K macroeconomic output.",
  households: "Cooking fuel, household size, and monthly spending (HCES 2023–24).",
  digital: "Mobile data, home Wi-Fi, smartphone, and computer use in 2025.",
};

const highlightIndicatorIds = [
  "population",
  "literacy",
  "valley-lfpr",
  "valley-establishments",
  "valley-lpg-cooking",
  "valley-home-internet",
] as const;

type GlanceItem = {
  label: string;
  value: string;
  meta: string;
  track?: {
    ratio: number;
    muted?: boolean;
    overlayRatio?: number;
  };
};

const controlClass =
  "min-h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function StatisticCard({ indicator }: { indicator: StatsIndicator }) {
  const Icon = categoryIcons[indicator.category];
  const source = statsSources[indicator.sourceId];
  const areaLabel = statsAreas[indicator.area].label;
  const formattedValue = formatStatistic(indicator);

  return (
    <article
      data-stat-card={indicator.id}
      className="flex flex-col gap-3.5 rounded-xl border border-border/80 bg-card p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium tabular-nums text-muted-foreground">
          <span
            className={cn(
              "font-semibold",
              indicator.area === "valley" ? "text-primary" : "text-foreground/80",
            )}
          >
            {areaLabel}
          </span>
          <span aria-hidden="true"> · </span>
          <span>{indicator.period}</span>
        </p>
        <Icon className="size-4 shrink-0 text-muted-foreground/75" aria-hidden="true" />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground">{indicator.title}</h3>
        <p className="mt-2 break-words font-serif text-4xl font-semibold tabular-nums tracking-tight text-foreground">
          {formattedValue}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{indicator.unit}</p>
      </div>

      {indicator.visual ? <IndicatorMicroVisual visual={indicator.visual} /> : null}

      <p className="text-sm leading-relaxed text-muted-foreground">{indicator.description}</p>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3">
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          title={`${source.title} (${indicator.locator})`}
          className="inline-flex min-h-8 items-center gap-1 rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {source.shortTitle}
          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <span className="text-right text-xs text-muted-foreground">{indicator.kind}</span>
      </div>
    </article>
  );
}

function downloadDistricts() {
  const rows = [
    [
      "District",
      "Population (2011)",
      "Population age 0-6 (2011)",
      "Literates age 7+ (2011)",
      "Literacy rate 2011 (%)",
      "Male literacy rate 2011 (%)",
      "Female literacy rate 2011 (%)",
      "Surveyed establishments (2025)",
      "Estimated establishments (2025)",
      "Estimated workers (2025)",
      "Female worker share 2025 (%)",
      "Manufacturing share 2025 (%)",
      "Hand-embroidery establishments (2025)",
      "Geography",
      "Census source",
      "ASUSE source",
    ],
    ...districtStats.map((district) => [
      district.name,
      district.population,
      district.children,
      district.literates,
      getLiteracyRate(district).toFixed(2),
      getMaleLiteracyRate(district).toFixed(2),
      getFemaleLiteracyRate(district).toFixed(2),
      district.surveyedEstablishments,
      Math.round(district.establishments),
      Math.round(district.establishmentWorkers),
      getFemaleWorkerShare(district).toFixed(2),
      getManufacturingShare(district).toFixed(2),
      Math.round(district.handEmbroideryEstablishments),
      "Kashmir Valley",
      statsSources.census.url,
      statsSources.asuse.url,
    ]),
  ];
  const csv = rows
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "kashmir-district-statistics.csv";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function StatsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const updateSearch = useCallback(
    (patch: Partial<StatsSearch>) => {
      void navigate({
        search: (prev) => {
          const next: StatsSearch = { ...prev, ...patch };
          for (const key of Object.keys(next) as (keyof StatsSearch)[]) {
            if (!next[key]) {
              delete next[key];
            }
          }
          return next;
        },
        replace: true,
        resetScroll: false,
      });
    },
    [navigate],
  );

  const selectedDistrict =
    findDistrictBySlug(search.district) ??
    districtStats.find((district) => district.id === "010") ??
    districtStats[0];

  const defaultCompareId = selectedDistrict.id === "010" ? "002" : "010";
  const parsedCompare = findDistrictBySlug(search.compare);
  const compareDistrictId =
    parsedCompare && parsedCompare.id !== selectedDistrict.id ? parsedCompare.id : defaultCompareId;
  const compareDistrict =
    districtStats.find((district) => district.id === compareDistrictId) ?? districtStats[0];

  const metric: MapMetric = search.metric ?? "districts";
  const view: DistrictExplorerView = search.view ?? "chart";
  const area: StatsArea | "all" = search.area ?? "all";

  const [inputQuery, setInputQuery] = useState(search.q ?? "");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const lastSyncedQueryRef = useRef<string | undefined>(search.q);
  const gsapRuntimeRef = useRef<GsapClientRuntime | null>(null);
  const captureRankFlipRef = useRef<(() => void) | null>(null);
  const topicGroupRef = useRef<HTMLDivElement>(null);
  const figuresContainerRef = useRef<HTMLDivElement>(null);
  const prevTopicFilterRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void loadClientGsap().then((runtime) => {
      if (cancelled || !runtime) return;
      gsapRuntimeRef.current = runtime;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (search.q !== lastSyncedQueryRef.current) {
      lastSyncedQueryRef.current = search.q;
      setInputQuery(search.q ?? "");
    }
  }, [search.q]);

  useEffect(() => {
    if (inputQuery === (search.q ?? "")) return;
    const trimmed = inputQuery.trim();
    const nextQ = trimmed.length === 0 ? undefined : inputQuery.slice(0, 80);
    if (nextQ === lastSyncedQueryRef.current) return;
    const timer = window.setTimeout(() => {
      lastSyncedQueryRef.current = nextQ;
      updateSearch({ q: nextQ });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [inputQuery, search.q, updateSearch]);

  const handleSelectDistrict = (id: string) => {
    const found = districtStats.find((district) => district.id === id);
    if (!found) return;
    if (found.id === compareDistrict.id) {
      updateSearch({
        district: getDistrictSlug(found),
        compare: getDistrictSlug(selectedDistrict),
      });
      return;
    }
    updateSearch({ district: getDistrictSlug(found) });
  };

  const handleSelectCompareDistrict = (id: string) => {
    const found = districtStats.find((district) => district.id === id);
    if (!found) return;
    if (found.id === selectedDistrict.id) {
      updateSearch({
        district: getDistrictSlug(compareDistrict),
        compare: getDistrictSlug(found),
      });
      return;
    }
    updateSearch({ compare: getDistrictSlug(found) });
  };

  const handleSwapDistricts = () => {
    updateSearch({
      district: getDistrictSlug(compareDistrict),
      compare: getDistrictSlug(selectedDistrict),
    });
  };

  const handleSelectMetric = (nextMetric: MapMetric) => {
    captureRankFlipRef.current?.();
    updateSearch({
      metric: nextMetric === "districts" ? undefined : nextMetric,
      rankMode: undefined,
    });
  };

  const handleSelectView = (nextView: DistrictExplorerView) => {
    updateSearch({ view: nextView === "chart" ? undefined : nextView });
  };

  const handleChangeChartMode = (nextMode: "metric" | "literacyGap") => {
    if (nextMode === "metric") {
      captureRankFlipRef.current?.();
    }
    updateSearch({ rankMode: nextMode === "literacyGap" ? "literacyGap" : undefined });
  };

  const handleSelectLens = (nextLens: string) => {
    updateSearch({ lens: nextLens === valleyHundredLenses[0].id ? undefined : nextLens });
  };

  const handleClearSearch = () => {
    lastSyncedQueryRef.current = undefined;
    setInputQuery("");
    updateSearch({ q: undefined });
    searchInputRef.current?.focus();
  };

  const handleResetFilters = () => {
    lastSyncedQueryRef.current = undefined;
    setInputQuery("");
    updateSearch({ topic: undefined, area: undefined, q: undefined });
  };

  const handleShowAllFiguresFromEmpty = () => {
    lastSyncedQueryRef.current = undefined;
    setInputQuery("");
    updateSearch({ topic: "all", area: undefined, q: undefined });
  };

  const normalizedFigureQuery = inputQuery.trim().toLowerCase();
  const compactFigureQuery = normalizedFigureQuery.replace(/[-–]/g, "");
  const spacedFigureQuery = normalizedFigureQuery.replace(/[-–]/g, " ");

  const activeTopicMode: "highlights" | "all" | StatsCategory =
    search.topic ?? (area !== "all" || normalizedFigureQuery.length > 0 ? "all" : "highlights");

  const highlightIndicators = useMemo(
    () =>
      highlightIndicatorIds.flatMap((id) => {
        const match = statsIndicators.find((indicator) => indicator.id === id);
        return match ? [match] : [];
      }),
    [],
  );

  const valleyGlanceFigures = useMemo<GlanceItem[]>(() => {
    const valleyHomeInternet = statsIndicators.find((i) => i.id === "valley-home-internet");
    const valleyHomeWifi = statsIndicators.find((i) => i.id === "valley-home-wifi");
    return [
      {
        label: "Population",
        value: formatCount(valleySummary.population),
        meta: "People across 10 districts · Census 2011",
      },
      {
        label: "Literacy, age 7+",
        value: formatRate(valleySummary.literacy),
        meta: "Combined Valley rate · Census 2011",
        track: {
          ratio: valleySummary.literacy / 100,
        },
      },
      {
        label: "Local businesses",
        value: formatCount(valleySummary.establishments),
        meta: "Unincorporated units · NSO ASUSE 2025",
      },
      {
        label: "Homes with internet",
        value: valleyHomeInternet ? formatStatistic(valleyHomeInternet) : "",
        meta: `Only ${valleyHomeWifi ? formatStatistic(valleyHomeWifi) : ""} fixed Wi-Fi · NSO 2025`,
        track: {
          ratio: (valleyHomeInternet?.value ?? 0) / 100,
          muted: true,
          overlayRatio: (valleyHomeWifi?.value ?? 0) / 100,
        },
      },
    ];
  }, []);

  const indicators = useMemo(() => {
    if (activeTopicMode === "highlights") {
      return highlightIndicators;
    }
    return statsIndicators.filter((indicator) => {
      if (activeTopicMode !== "all" && indicator.category !== activeTopicMode) return false;
      if (area !== "all" && indicator.area !== area) return false;
      if (!normalizedFigureQuery) return true;
      const source = statsSources[indicator.sourceId];
      const haystack = [
        indicator.title,
        indicator.description,
        indicator.unit,
        indicator.period,
        source.shortTitle,
      ]
        .join(" ")
        .toLowerCase();
      return (
        haystack.includes(normalizedFigureQuery) ||
        (compactFigureQuery.length > 0 &&
          haystack.replace(/[-–]/g, "").includes(compactFigureQuery)) ||
        (spacedFigureQuery.length > 0 && haystack.replace(/[-–]/g, " ").includes(spacedFigureQuery))
      );
    });
  }, [
    activeTopicMode,
    area,
    normalizedFigureQuery,
    compactFigureQuery,
    spacedFigureQuery,
    highlightIndicators,
  ]);

  const groupedIndicators = useMemo(() => {
    return statsCategories
      .map((cat) => ({
        ...cat,
        items: indicators.filter((indicator) => indicator.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [indicators]);

  const isFiltered =
    search.topic !== undefined || area !== "all" || normalizedFigureQuery.length > 0;
  const showGroupedByTopic = activeTopicMode === "all" && normalizedFigureQuery.length === 0;

  useIsomorphicLayoutEffect(() => {
    const filterKey = `${activeTopicMode}:${area}`;
    const prevKey = prevTopicFilterRef.current;
    prevTopicFilterRef.current = filterKey;
    if (prevKey === null || prevKey === filterKey) return;

    const runtime = gsapRuntimeRef.current;
    if (!runtime || runtime.prefersReducedMotion()) return;

    if (topicGroupRef.current) {
      const activePill = topicGroupRef.current.querySelector<HTMLElement>(
        `[data-topic-pill="${activeTopicMode}"]`,
      );
      if (activePill) {
        runtime.gsap.fromTo(
          activePill,
          { scale: 0.94 },
          {
            scale: 1,
            duration: 0.24,
            ease: "back.out(2)",
            overwrite: "auto",
            clearProps: "transform",
          },
        );
      }
    }

    if (figuresContainerRef.current) {
      const cards = Array.from(
        figuresContainerRef.current.querySelectorAll<HTMLElement>("[data-stat-card]"),
      );
      if (cards.length > 0) {
        runtime.gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.24,
            stagger: { each: 0.015, from: "start" },
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity,visibility",
          },
        );
      }
    }
  }, [activeTopicMode, area]);

  return (
    <SiteLayout>
      <PageIntro
        label="Stats"
        title="Kashmir, in numbers"
        description="A visual, source-linked guide to population, literacy, schools, work, small businesses, household life, and digital access across Kashmir Valley and Jammu & Kashmir."
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-3 text-xs">
          <nav aria-label="On this page" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {[
              { href: "#districts", label: "10 districts" },
              { href: "#hundred", label: "100-unit view" },
              { href: "#figures", label: `${statsIndicators.length} figures` },
              { href: "#sources", label: "Sources & methods" },
            ].map((jump) => (
              <a
                key={jump.href}
                href={jump.href}
                className="inline-flex min-h-8 items-center rounded-sm font-semibold text-foreground underline-offset-4 transition-colors duration-150 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {jump.label}
              </a>
            ))}
          </nav>
          <span aria-hidden="true" className="text-muted-foreground/60">
            ·
          </span>
          <span className="text-muted-foreground">
            Reviewed <time dateTime={statsReviewedDate}>13 November 2026</time>
          </span>
        </div>
      </PageIntro>

      <section
        aria-label="Kashmir Valley at a glance"
        className="mx-auto max-w-6xl px-4 pb-10 sm:px-6"
      >
        <Reveal>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {valleyGlanceFigures.map((item) => (
              <div key={item.label} className="flex flex-col bg-card p-5">
                <dt className="text-xs font-semibold text-muted-foreground">{item.label}</dt>
                <dd className="mt-1.5 font-serif text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl">
                  {item.value}
                </dd>
                <dd className="mt-1 flex flex-1 flex-col justify-between gap-2.5 text-xs leading-relaxed text-muted-foreground">
                  <span>{item.meta}</span>
                  {item.track ? (
                    <div
                      className="relative h-1 w-full overflow-hidden rounded-full bg-muted"
                      aria-hidden="true"
                    >
                      <div
                        className={cn(
                          "absolute inset-y-0 left-0 h-full w-full origin-left rounded-full",
                          item.track.muted ? "bg-primary/35" : "bg-primary/80",
                        )}
                        style={{
                          transform: `scaleX(${Math.min(1, Math.max(0, item.track.ratio))})`,
                        }}
                      />
                      {item.track.overlayRatio !== undefined ? (
                        <div
                          className="absolute inset-y-0 left-0 h-full w-full origin-left rounded-full bg-chart-2"
                          style={{
                            transform: `scaleX(${Math.min(1, Math.max(0, item.track.overlayRatio))})`,
                          }}
                        />
                      ) : null}
                    </div>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <DistrictMap
        selectedId={selectedDistrict.id}
        onSelectDistrict={handleSelectDistrict}
        metric={metric}
        onSelectMetric={handleSelectMetric}
      />

      <DistrictExplorerTabs
        view={view}
        onChangeView={handleSelectView}
        selectedId={selectedDistrict.id}
        onSelectDistrict={handleSelectDistrict}
        compareId={compareDistrictId}
        onSelectCompareDistrict={handleSelectCompareDistrict}
        onSwapDistricts={handleSwapDistricts}
        metric={metric}
        onSelectMetric={handleSelectMetric}
        chartMode={search.rankMode ?? "metric"}
        onChangeChartMode={handleChangeChartMode}
        onDownloadCsv={downloadDistricts}
        captureRankFlipRef={captureRankFlipRef}
      />

      <ValleyHundredSection
        lensId={search.lens ?? valleyHundredLenses[0].id}
        onSelectLens={handleSelectLens}
      />

      <section
        id="figures"
        aria-labelledby="figures-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-14 sm:px-6"
      >
        <SectionHeading
          id="figures-heading"
          title="Explore all verified figures"
          description="Filter by topic, switch between Kashmir Valley (10 districts) and wider Jammu & Kashmir, or search for any subject."
        />

        <div className="mt-5 space-y-3 border-y border-border/80 py-4">
          <div
            ref={topicGroupRef}
            role="group"
            aria-label="Filter statistics by topic"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              data-topic-pill="highlights"
              aria-pressed={activeTopicMode === "highlights"}
              onClick={handleResetFilters}
              className={cn(
                "min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.96] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                activeTopicMode === "highlights"
                  ? "border-primary bg-primary text-primary-foreground shadow-xs"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:bg-accent hover:text-foreground",
              )}
            >
              Highlights
            </button>
            <button
              type="button"
              data-topic-pill="all"
              aria-pressed={activeTopicMode === "all"}
              onClick={() => updateSearch({ topic: "all" })}
              className={cn(
                "min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold tabular-nums transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.96] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                activeTopicMode === "all"
                  ? "border-primary bg-primary text-primary-foreground shadow-xs"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:bg-accent hover:text-foreground",
              )}
            >
              All figures ({statsIndicators.length})
            </button>
            {statsCategories.map((item) => {
              const isSelected = activeTopicMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-topic-pill={item.id}
                  aria-pressed={isSelected}
                  onClick={() => updateSearch({ topic: item.id })}
                  className={cn(
                    "min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.96] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground shadow-xs"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:bg-accent hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter statistics by geographic area"
              className="inline-flex flex-wrap items-center gap-1.5"
            >
              <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Area
              </span>
              {(
                [
                  { id: "all", label: "All areas" },
                  { id: "valley", label: "Kashmir Valley (10 districts)" },
                  { id: "jk", label: "Jammu & Kashmir (UT)" },
                ] as const
              ).map((option) => {
                const isSelected = area === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      updateSearch({ area: option.id === "all" ? undefined : option.id })
                    }
                    className={cn(
                      "min-h-9 cursor-pointer rounded-md border px-3 py-1 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                      isSelected
                        ? "border-primary bg-accent text-primary"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:bg-muted hover:text-foreground",
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                maxLength={80}
                value={inputQuery}
                onChange={(event) => setInputQuery(event.target.value)}
                placeholder="Search figures (Wi-Fi, apples, LPG…)"
                aria-label="Search figures by keyword"
                className={cn(
                  controlClass,
                  "w-full pl-9 pr-10 [&::-webkit-search-cancel-button]:appearance-none",
                )}
              />
              {inputQuery.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute right-1 top-1/2 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="my-4 flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">
            {activeTopicMode === "highlights"
              ? `Showing ${highlightIndicators.length} highlights out of ${statsIndicators.length} verified figures`
              : `${indicators.length} ${indicators.length === 1 ? "figure" : "figures"} shown`}
          </p>
          {isFiltered ? (
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Reset filters
            </button>
          ) : null}
        </div>

        <div ref={figuresContainerRef}>
          {activeTopicMode === "highlights" ? (
            <div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {highlightIndicators.map((indicator) => (
                  <StatisticCard key={indicator.id} indicator={indicator} />
                ))}
              </div>
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => updateSearch({ topic: "all" })}
                  className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card px-5 py-2 text-sm font-semibold text-foreground transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-primary/50 hover:bg-accent hover:text-primary active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Show all {statsIndicators.length} figures
                </button>
              </div>
            </div>
          ) : indicators.length > 0 ? (
            showGroupedByTopic ? (
              <div className="space-y-10">
                {groupedIndicators.map((group) => {
                  const GroupIcon = categoryIcons[group.id];
                  return (
                    <div key={group.id}>
                      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2.5">
                        <div className="flex items-center gap-2">
                          <GroupIcon className="size-4 text-primary" aria-hidden="true" />
                          <h3 className="font-serif text-2xl text-foreground">{group.label}</h3>
                          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums text-muted-foreground">
                            {group.items.length}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {categorySummaries[group.id]}
                        </p>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {group.items.map((indicator) => (
                          <StatisticCard key={indicator.id} indicator={indicator} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {indicators.map((indicator) => (
                  <StatisticCard key={indicator.id} indicator={indicator} />
                ))}
              </div>
            )
          ) : (
            <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center">
              <p className="font-semibold text-foreground">
                No verified figures match this selection.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {activeTopicMode === "education" && area === "valley"
                  ? "The school figures currently cover all of Jammu & Kashmir."
                  : (activeTopicMode === "population" ||
                        activeTopicMode === "literacy" ||
                        activeTopicMode === "work" ||
                        activeTopicMode === "digital") &&
                      area === "jk"
                    ? "Figures in this topic focus on Kashmir Valley’s ten districts (with J&K comparisons noted inside each card)."
                    : "Try clearing the search box or choosing another topic or area."}
              </p>
              <button
                type="button"
                onClick={handleShowAllFiguresFromEmpty}
                className="mt-4 min-h-10 cursor-pointer rounded-md px-4 py-2 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Show all figures
              </button>
            </div>
          )}
        </div>
      </section>

      <section
        id="sources"
        aria-labelledby="sources-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-6 pt-4 sm:px-6"
      >
        <SectionHeading
          id="sources-heading"
          title="Sources & methods"
          description="Each figure keeps its original reporting period and geographic scope. A newer publication can contain older data, and sample survey estimates carry sampling margins."
        />
        <div className="mt-6 grid gap-x-8 sm:grid-cols-2">
          {Object.entries(statsSources).map(([id, source]) => (
            <article key={id} className="border-t border-border py-5">
              <h3 className="font-serif text-xl text-foreground">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {source.title}
                  <ArrowUpRight className="ml-1 inline size-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              <p className="mt-2 text-xs font-semibold text-muted-foreground">{source.publisher}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{source.detail}</p>
            </article>
          ))}
        </div>
        <div className="mt-3 grid gap-6 border-y border-border py-5 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2 sm:gap-8">
          <div className="space-y-3">
            <p>
              <span className="font-semibold text-foreground">Kashmir Valley vs. J&K:</span> Kashmir
              Valley covers the ten districts in the map above (Anantnag, Bandipora, Baramulla,
              Budgam, Ganderbal, Kulgam, Kupwara, Pulwama, Shopian, and Srinagar). School counts,
              GSDP, per-capita income, and published rural/urban monthly spending cover the whole
              union territory and are labelled{" "}
              <span className="font-semibold text-foreground">Jammu & Kashmir</span>.
            </p>
            <p>
              <span className="font-semibold text-foreground">How literacy is calculated:</span>{" "}
              literate people ÷ (total population − children aged 0–6) × 100 across combined counts,
              never by averaging district percentages.
            </p>
          </div>
          <div className="space-y-3">
            <p>
              <span className="font-semibold text-foreground">2023–25 survey estimates:</span> PLFS,
              ASUSE, HCES, and Telecom figures apply official NSO sampling multipliers to unit-level
              microdata for NSS Region 013 (Kashmir Valley) and State 01 (Jammu & Kashmir). ASUSE
              business counts exclude household residential rentals (NIC 68108) to match published
              MoSPI tables, and HCES 2023–24 covered nine sampled Valley districts (Shopian had no
              sampled blocks).
            </p>
          </div>
        </div>
      </section>

      <ReadingTrail
        items={[
          {
            to: "/civic-guide",
            title: "Civic guide",
            description:
              "Plain-language steps for RTI requests, consumer rights, cybercrime reporting, and verifying news.",
          },
          {
            to: "/history",
            title: "History of Kashmir",
            description:
              "Trace Kashmir from Neolithic Burzahom to 1947, with sources and evidence levels marked clearly.",
          },
        ]}
      />
    </SiteLayout>
  );
}
