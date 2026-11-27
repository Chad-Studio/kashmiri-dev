import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Eye, RotateCcw, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { ScriptSpecimenVisual } from "@/components/KashmirMotifs";
import { PageIntro, SectionHeading } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { phrases, scripts, vocabulary } from "@/data/language";
import { cn } from "@/lib/utils";

export type LanguageSearch = {
  q?: string;
  origin?: "all" | "native" | "loanword";
};

type PracticeMode = "all" | "hide-english" | "hide-koshur";

const originFilters: Array<{ value: "all" | "native" | "loanword"; label: string; count: number }> =
  [
    { value: "all", label: "All words", count: vocabulary.length },
    {
      value: "native",
      label: "Native Koshur",
      count: vocabulary.filter((word) => !word.isLoanword).length,
    },
    {
      value: "loanword",
      label: "Loanwords",
      count: vocabulary.filter((word) => word.isLoanword).length,
    },
  ];

const practiceModes: Array<{ value: PracticeMode; label: string }> = [
  { value: "all", label: "Show all" },
  { value: "hide-english", label: "Hide English" },
  { value: "hide-koshur", label: "Hide Koshur" },
];

function formatEllipsis(text: string): string {
  return text.replaceAll("...", "…");
}

export const Route = createFileRoute("/language/")({
  validateSearch: (search: Record<string, unknown>): LanguageSearch => {
    const next: LanguageSearch = {};
    if (typeof search.q === "string") {
      const trimmed = search.q.trim().slice(0, 60);
      if (trimmed) {
        next.q = trimmed;
      }
    }
    if (search.origin === "native" || search.origin === "loanword") {
      next.origin = search.origin;
    }
    return next;
  },
  head: () => ({
    meta: [
      { title: "Kashmiri Language (Koshur) | Kashmiri.dev" },
      {
        name: "description",
        content:
          "Learn about Kashmiri (Koshur): its scripts, common words, and everyday phrases. Made for beginners.",
      },
      { property: "og:title", content: "Kashmiri Language (Koshur) | Kashmiri.dev" },
      {
        property: "og:description",
        content:
          "A gentle intro to the Kashmiri language, including scripts, starter vocabulary, and common phrases.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/language" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/language" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Kashmiri Language (Koshur)",
          description:
            "Scripts, starter vocabulary, and everyday phrases in Kashmiri, for beginners.",
          inLanguage: "en",
          learningResourceType: "Language guide",
          url: "https://www.kashmiri.dev/language",
        }),
      },
    ],
  }),
  component: LanguagePage,
});

function LoanwordBadge() {
  return (
    <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
      Loanword
    </span>
  );
}

function LanguagePage() {
  const { q, origin } = Route.useSearch();
  const navigate = Route.useNavigate();

  const [queryInput, setQueryInput] = useState(q ?? "");
  const prevUrlQueryRef = useRef(q);

  const [practiceMode, setPracticeMode] = useState<PracticeMode>("all");
  const [revealedWords, setRevealedWords] = useState<Set<string>>(() => new Set());
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);
  const [scriptReplays, setScriptReplays] = useState<Record<string, number>>({});
  const copyTimerRef = useRef<number | null>(null);

  const replayScript = (scriptName: string) => {
    setScriptReplays((prev) => ({ ...prev, [scriptName]: (prev[scriptName] ?? 0) + 1 }));
  };

  const activeOrigin: "all" | "native" | "loanword" =
    origin === "native" || origin === "loanword" ? origin : "all";

  useEffect(() => {
    if (prevUrlQueryRef.current !== q) {
      prevUrlQueryRef.current = q;
      setQueryInput(q ?? "");
    }
  }, [q]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const updateQuery = (rawValue: string) => {
    const nextInput = rawValue.slice(0, 60);
    setQueryInput(nextInput);
    const trimmed = nextInput.trim();
    prevUrlQueryRef.current = trimmed || undefined;
    void navigate({
      search: (prev) => {
        const next: LanguageSearch = {};
        if (trimmed) next.q = trimmed;
        if (prev.origin === "native" || prev.origin === "loanword") {
          next.origin = prev.origin;
        }
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  };

  const updateOrigin = (nextOrigin: "all" | "native" | "loanword") => {
    void navigate({
      search: (prev) => {
        const next: LanguageSearch = {};
        if (prev.q) next.q = prev.q;
        if (nextOrigin === "native" || nextOrigin === "loanword") {
          next.origin = nextOrigin;
        }
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  };

  const resetFilters = () => {
    setQueryInput("");
    prevUrlQueryRef.current = undefined;
    void navigate({
      search: {},
      replace: true,
      resetScroll: false,
    });
  };

  const handlePracticeModeChange = (nextMode: PracticeMode) => {
    setPracticeMode(nextMode);
    setRevealedWords(new Set());
  };

  const toggleRevealWord = (koshurKey: string) => {
    setRevealedWords((prev) => {
      const next = new Set(prev);
      if (next.has(koshurKey)) {
        next.delete(koshurKey);
      } else {
        next.add(koshurKey);
      }
      return next;
    });
  };

  const filtered = useMemo(() => {
    const normalizedQuery = queryInput.trim().toLowerCase();
    return vocabulary.filter((word) => {
      if (activeOrigin === "native" && word.isLoanword) return false;
      if (activeOrigin === "loanword" && !word.isLoanword) return false;
      if (!normalizedQuery) return true;
      return (
        word.koshur.toLowerCase().includes(normalizedQuery) ||
        word.english.toLowerCase().includes(normalizedQuery) ||
        (word.note?.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [queryInput, activeOrigin]);

  const allVisibleRevealed =
    filtered.length > 0 && filtered.every((word) => revealedWords.has(word.koshur));

  const toggleRevealAll = () => {
    if (allVisibleRevealed) {
      setRevealedWords(new Set());
      return;
    }
    setRevealedWords(new Set(filtered.map((word) => word.koshur)));
  };

  const copyPhraseText = async (phraseKey: string, textToCopy: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedPhrase(phraseKey);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedPhrase(null), 1600);
    } catch {
      setCopiedPhrase(null);
    }
  };

  return (
    <>
      <PageIntro
        label="Language"
        title="Koshur, the Kashmiri language"
        description={
          <p>
            Kashmiri, called <em>Koshur</em> by its speakers, is spoken by around 7 million people,
            mostly in the Kashmir valley. It has a rich poetry tradition and a long, mixed heritage
            of Sanskrit, Persian, and Central Asian influence. Kashmiri is one of the 22 scheduled
            languages of India.
          </p>
        }
      />

      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <SectionHeading title="Scripts" />
        <div className="mt-5 grid sm:grid-cols-3 sm:gap-x-6">
          {scripts.map((script) => (
            <article
              key={script.name}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  replayScript(script.name);
                }
              }}
              className="flex flex-col border-t border-border py-5"
            >
              <ScriptSpecimenVisual
                scriptName={script.name}
                replayToken={scriptReplays[script.name] ?? 0}
                disableHoverReplay
              />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl text-foreground">{script.name}</h3>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {script.status}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {script.description}
              </p>
            </article>
          ))}
        </div>
      </Reveal>

      <section
        aria-labelledby="vocabulary-heading"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6"
      >
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="vocabulary-heading" title="Starter vocabulary" />

            <div className="flex w-full flex-col gap-1.5 sm:max-w-xs">
              <label htmlFor="vocabulary-search" className="text-sm font-medium text-foreground">
                Search Koshur or English
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="vocabulary-search"
                  type="search"
                  maxLength={60}
                  placeholder="Type a word (e.g. aab, house)"
                  value={queryInput}
                  onChange={(event) => updateQuery(event.target.value)}
                  className="h-11 bg-card pl-9 pr-10 [&::-webkit-search-cancel-button]:appearance-none"
                />
                {queryInput.length > 0 && (
                  <button
                    type="button"
                    onClick={() => updateQuery("")}
                    aria-label="Clear vocabulary search"
                    className="absolute right-1 inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-out-quint)] hover:bg-accent hover:text-foreground active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-3xl border-s-2 border-primary/40 ps-4 text-sm leading-relaxed text-muted-foreground">
            Roman spellings of Kashmiri vary, so treat these as a starting point rather than a fixed
            standard. We are reviewing the words with native speakers and plan to add native script
            and audio.
          </p>

          <div className="mt-6 flex flex-col gap-4 border-y border-border/80 py-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="group"
                aria-label="Filter words by origin"
                className="flex flex-wrap items-center gap-2"
              >
                {originFilters.map((filter) => {
                  const isSelected = activeOrigin === filter.value;
                  return (
                    <button
                      key={filter.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => updateOrigin(filter.value)}
                      className={cn(
                        "inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out-quint)] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-accent/50",
                      )}
                    >
                      <span>{filter.label}</span>
                      <span className="tabular-nums opacity-75">{filter.count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Practice mode
                </span>
                <div
                  role="group"
                  aria-label="Vocabulary practice mode"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-muted/60 p-1"
                >
                  {practiceModes.map((mode) => {
                    const isActive = practiceMode === mode.value;
                    return (
                      <button
                        key={mode.value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handlePracticeModeChange(mode.value)}
                        className={cn(
                          "inline-flex min-h-9 items-center rounded-md px-3 py-1.5 text-xs font-semibold transition-[background-color,color,transform] duration-150 ease-[var(--ease-out-quint)] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-3">
              <p aria-live="polite" className="tabular-nums text-sm text-muted-foreground">
                {filtered.length} of {vocabulary.length} words shown
                {practiceMode !== "all" ? " · Tap any hidden word to reveal it." : ""}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {practiceMode !== "all" && filtered.length > 0 && (
                  <Button type="button" variant="outline" size="sm" onClick={toggleRevealAll}>
                    <Eye className="size-3.5" aria-hidden="true" />
                    {allVisibleRevealed ? "Hide all" : "Reveal all"}
                  </Button>
                )}
                {(queryInput.trim().length > 0 || activeOrigin !== "all") && (
                  <Button type="button" variant="outline" size="sm" onClick={resetFilters}>
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    Reset filters
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-border bg-card">
            {filtered.length > 0 ? (
              <ul key={activeOrigin} className="vocab-list-in -mb-px grid md:grid-cols-2">
                {filtered.map((word) => {
                  const isRevealed = revealedWords.has(word.koshur);
                  return (
                    <li
                      key={word.koshur}
                      className="flex items-start justify-between gap-4 border-b border-border px-4 py-3.5 transition-colors duration-150 ease-[var(--ease-out-quint)] hover:bg-accent/35 md:odd:border-r"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {practiceMode === "hide-koshur" ? (
                            <button
                              type="button"
                              aria-expanded={isRevealed}
                              onClick={() => toggleRevealWord(word.koshur)}
                              className={cn(
                                "inline-flex min-h-9 items-center gap-1.5 rounded-md border px-2.5 py-1 text-left transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out-quint)] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                isRevealed
                                  ? "border-primary/35 bg-primary/10 font-serif text-lg text-foreground"
                                  : "border-dashed border-border bg-muted/70 text-xs font-semibold text-muted-foreground hover:border-primary/50 hover:text-foreground",
                              )}
                            >
                              {isRevealed ? (
                                <>
                                  <span key="revealed" lang="ks" className="reveal-unmask">
                                    {word.koshur}
                                  </span>
                                  <span className="sr-only"> (hide Koshur for {word.english})</span>
                                </>
                              ) : (
                                <>
                                  <Eye
                                    className="size-3.5 shrink-0 text-primary"
                                    aria-hidden="true"
                                  />
                                  Reveal Koshur
                                  <span className="sr-only"> for {word.english}</span>
                                </>
                              )}
                            </button>
                          ) : (
                            <span lang="ks" className="font-serif text-lg text-foreground">
                              {word.koshur}
                            </span>
                          )}
                          {word.isLoanword && <LoanwordBadge />}
                        </div>
                        {word.note && (
                          <p className="mt-1 text-sm leading-snug text-muted-foreground">
                            {word.note}
                          </p>
                        )}
                      </div>

                      {practiceMode === "hide-english" ? (
                        <button
                          type="button"
                          aria-expanded={isRevealed}
                          onClick={() => toggleRevealWord(word.koshur)}
                          className={cn(
                            "inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-right transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out-quint)] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isRevealed
                              ? "border-primary/35 bg-primary/10 text-sm font-medium text-foreground"
                              : "border-dashed border-border bg-muted/70 text-xs font-semibold text-muted-foreground hover:border-primary/50 hover:text-foreground",
                          )}
                        >
                          {isRevealed ? (
                            <>
                              <span key="revealed" className="reveal-unmask">
                                {word.english}
                              </span>
                              <span className="sr-only"> (hide English for {word.koshur})</span>
                            </>
                          ) : (
                            <>
                              <Eye className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                              Reveal English
                              <span className="sr-only"> for {word.koshur}</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <span className="shrink-0 text-right text-sm text-muted-foreground">
                          {word.english}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="vocab-list-in flex flex-col items-center gap-3 px-4 py-10 text-center">
                <p className="text-sm text-muted-foreground">
                  No word matches your search or filter. Try a shorter spelling or reset the
                  filters.
                </p>
                <Button type="button" variant="outline" size="sm" onClick={resetFilters}>
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Reset filters
                </Button>
              </div>
            )}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Words are shown in Roman transliteration. Pronunciation may vary by region.
          </p>
        </Reveal>
      </section>

      <section
        id="common-phrases"
        aria-labelledby="common-phrases-heading"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6"
      >
        <Reveal>
          <SectionHeading id="common-phrases-heading" title="Common phrases" />
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {phrases.map((phrase) => {
              const koshurDisplay = formatEllipsis(phrase.koshur);
              const englishDisplay = formatEllipsis(phrase.english);
              const isCopied = copiedPhrase === phrase.koshur;
              return (
                <li
                  key={phrase.koshur}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p lang="ks" className="font-serif text-lg text-foreground">
                        {koshurDisplay}
                      </p>
                      {phrase.isLoanword && <LoanwordBadge />}
                    </div>
                    {phrase.note && (
                      <p className="mt-1 text-sm leading-snug text-muted-foreground">
                        {phrase.note}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                    <p className="text-sm text-muted-foreground sm:max-w-sm sm:text-right">
                      {englishDisplay}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => void copyPhraseText(phrase.koshur, koshurDisplay)}
                      className={cn(
                        "shrink-0",
                        isCopied &&
                          "border-evidence-established-border bg-evidence-established-bg text-evidence-established hover:bg-evidence-established-bg",
                      )}
                    >
                      <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
                        <Copy
                          className={
                            isCopied
                              ? "absolute size-3.5 scale-75 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
                              : "absolute size-3.5 scale-100 opacity-100 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
                          }
                          aria-hidden="true"
                        />
                        <Check
                          className={
                            isCopied
                              ? "absolute size-3.5 scale-100 opacity-100 transition-[opacity,transform] duration-200 ease-[var(--ease-out-expo)] motion-reduce:transform-none motion-reduce:transition-none"
                              : "absolute size-3.5 scale-75 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
                          }
                          aria-hidden="true"
                        />
                      </span>
                      <span className="relative inline-grid items-center overflow-hidden">
                        <span
                          aria-hidden={isCopied}
                          className={
                            isCopied
                              ? "col-start-1 row-start-1 -translate-y-1.5 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
                              : "col-start-1 row-start-1 translate-y-0 opacity-100 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
                          }
                        >
                          Copy
                        </span>
                        <span
                          aria-hidden={!isCopied}
                          className={
                            isCopied
                              ? "col-start-1 row-start-1 translate-y-0 opacity-100 transition-[opacity,transform] duration-200 ease-[var(--ease-out-expo)] motion-reduce:transform-none motion-reduce:transition-none"
                              : "col-start-1 row-start-1 translate-y-1.5 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
                          }
                        >
                          Copied
                        </span>
                      </span>
                      <span className="sr-only"> {koshurDisplay}</span>
                    </Button>
                    <span className="sr-only" role="status" aria-live="polite">
                      {isCopied ? `${koshurDisplay} copied to clipboard.` : ""}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </section>

      <Reveal as="section" className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6">
        <div className="border-t border-border pt-5">
          <h2 className="font-serif text-xl text-foreground">Sources</h2>
          <ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>
              Braj B. Kachru, An Introduction to Spoken Kashmiri (University of Illinois, 1973)
            </li>
            <li>Wiktionary: Kashmiri word list</li>
          </ul>
        </div>
      </Reveal>

      <ReadingTrail
        items={[
          {
            to: "/language/numbers",
            title: "Kashmiri counting: 1 to 50",
            description:
              "Learn and quiz yourself on Koshur numbers from one to fifty, grouped by tens.",
          },
          {
            to: "/watch-listen",
            title: "Watch & listen",
            description:
              "Hear spoken Kashmiri through curated channels, programmes, and audio archives.",
          },
        ]}
      />
    </>
  );
}
