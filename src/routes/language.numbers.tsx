import { createFileRoute } from "@tanstack/react-router";
import { Eye } from "lucide-react";
import { useState } from "react";

import { PageIntro } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { numbers } from "@/data/numbers";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/language/numbers")({
  head: () => ({
    meta: [
      { title: "Kashmiri Counting 1 to 50 (Koshur Numbers) | Kashmiri.dev" },
      {
        name: "description",
        content:
          "Learn Kashmiri counting from 1 to 50 in simple Roman transliteration. Koshur numbers for beginners, with notes on pronunciation and sources.",
      },
      { property: "og:title", content: "Kashmiri Counting 1 to 50 | Kashmiri.dev" },
      {
        property: "og:description",
        content: "Kashmiri (Koshur) numbers 1 to 50 with easy Roman spellings for beginners.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/language/numbers" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/language/numbers" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Kashmiri Counting 1 to 50",
          description:
            "Kashmiri (Koshur) numbers from 1 to 50 in Roman transliteration, for beginners.",
          inLanguage: "en",
          learningResourceType: "Language guide",
          url: "https://www.kashmiri.dev/language/numbers",
          isPartOf: {
            "@type": "LearningResource",
            name: "Kashmiri Language (Koshur)",
            url: "https://www.kashmiri.dev/language",
          },
        }),
      },
    ],
  }),
  component: NumbersPage,
});

type PracticeMode = "all" | "hide-koshur" | "hide-english";

const practiceModes: Array<{ value: PracticeMode; label: string }> = [
  { value: "all", label: "Show all" },
  { value: "hide-koshur", label: "Hide Koshur" },
  { value: "hide-english", label: "Hide English" },
];

const numberGroups = [
  { label: "1 to 10", pillLabel: "1–10", from: 1, to: 10 },
  { label: "11 to 20", pillLabel: "11–20", from: 11, to: 20 },
  { label: "21 to 30", pillLabel: "21–30", from: 21, to: 30 },
  { label: "31 to 40", pillLabel: "31–40", from: 31, to: 40 },
  { label: "41 to 50", pillLabel: "41–50", from: 41, to: 50 },
];

function NumbersPage() {
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("all");
  const [revealedDigits, setRevealedDigits] = useState<Set<number>>(() => new Set());

  const handlePracticeModeChange = (nextMode: PracticeMode) => {
    setPracticeMode(nextMode);
    setRevealedDigits(new Set());
  };

  const toggleRevealDigit = (digit: number) => {
    setRevealedDigits((prev) => {
      const next = new Set(prev);
      if (next.has(digit)) {
        next.delete(digit);
      } else {
        next.add(digit);
      }
      return next;
    });
  };

  const allRevealed = revealedDigits.size === numbers.length;

  const toggleRevealAll = () => {
    if (allRevealed) {
      setRevealedDigits(new Set());
      return;
    }
    setRevealedDigits(new Set(numbers.map((item) => item.digit)));
  };

  return (
    <>
      <PageIntro
        label="Language / Numbers"
        breadcrumbs={[{ label: "Language", to: "/language" }, { label: "Counting 1 to 50" }]}
        title="Kashmiri counting: 1 to 50"
        description={
          <p>
            A simple list of Kashmiri (<em>Koshur</em>) numbers from one to fifty, written in Roman
            letters so beginners can read them easily. Numbers are grouped by tens to make them
            easier to remember.
          </p>
        }
      >
        <p className="max-w-2xl border-s-2 border-border ps-4 text-sm leading-relaxed text-muted-foreground">
          Roman spellings can differ between books and regions, so you may see these numbers written
          in other ways. We are reviewing the forms with native speakers and plan to add
          Perso-Arabic script and audio.
        </p>
      </PageIntro>

      <section
        aria-label="Number navigation and practice controls"
        className="mx-auto max-w-6xl px-4 pb-2 sm:px-6"
      >
        <Reveal className="flex flex-col gap-4 border-y border-border/80 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Jump to number group" className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Jump to
              </span>
              {numberGroups.map((group) => (
                <a
                  key={group.pillLabel}
                  href={`#group-${group.from}-${group.to}`}
                  className="tabular-nums inline-flex min-h-10 items-center rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition-[border-color,background-color,color] duration-150 hover:border-primary/55 hover:bg-accent/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {group.pillLabel}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Practice mode
              </span>
              <div
                role="group"
                aria-label="Counting practice mode"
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
                        "inline-flex min-h-9 items-center rounded-md px-3 py-1.5 text-xs font-semibold transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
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

          {practiceMode !== "all" && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-3">
              <p aria-live="polite" className="tabular-nums text-sm text-muted-foreground">
                {revealedDigits.size} of {numbers.length} revealed · Tap any hidden item to check
                your answer.
              </p>
              <Button type="button" variant="outline" size="sm" onClick={toggleRevealAll}>
                <Eye className="size-3.5" aria-hidden="true" />
                {allRevealed ? "Hide all" : "Reveal all"}
              </Button>
            </div>
          )}
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 md:grid-cols-2">
        {numberGroups.map((group, index) => (
          <Reveal key={group.label} delayMs={(index % 2) * 60}>
            <div id={`group-${group.from}-${group.to}`}>
              <h2 className="mb-3 font-serif text-2xl text-foreground">{group.label}</h2>
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <ul className="divide-y divide-border">
                  {numbers
                    .filter((number) => number.digit >= group.from && number.digit <= group.to)
                    .map((number) => {
                      const isTen = number.digit % 10 === 0;
                      const isRevealed = revealedDigits.has(number.digit);
                      const englishWord = toEnglishWord(number.digit);

                      return (
                        <li
                          key={number.digit}
                          className={cn(
                            "grid grid-cols-[2.75rem_minmax(0,1fr)_minmax(6.5rem,auto)] items-center gap-3 px-4 py-3",
                            isTen && "bg-accent/55",
                          )}
                        >
                          <span className="tabular-nums font-mono text-sm font-semibold text-primary">
                            {number.digit}
                          </span>

                          <div className="flex min-w-0 flex-wrap items-center gap-2">
                            {practiceMode === "hide-koshur" ? (
                              <button
                                type="button"
                                aria-expanded={isRevealed}
                                onClick={() => toggleRevealDigit(number.digit)}
                                className={cn(
                                  "inline-flex min-h-9 items-center gap-1.5 rounded-md border px-2.5 py-1 text-left transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                  isRevealed
                                    ? "border-primary/35 bg-primary/10 font-serif text-lg text-foreground"
                                    : "border-dashed border-border bg-muted/70 text-xs font-semibold text-muted-foreground hover:border-primary/50 hover:text-foreground",
                                )}
                              >
                                {isRevealed ? (
                                  <>
                                    <span key="revealed" lang="ks" className="reveal-unmask">
                                      {number.koshur}
                                    </span>
                                    <span className="sr-only">
                                      {" "}
                                      (hide Koshur for {number.digit})
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <Eye
                                      className="size-3.5 shrink-0 text-primary"
                                      aria-hidden="true"
                                    />
                                    Reveal
                                    <span className="sr-only"> Koshur for {number.digit}</span>
                                  </>
                                )}
                              </button>
                            ) : (
                              <span lang="ks" className="font-serif text-lg text-foreground">
                                {number.koshur}
                              </span>
                            )}

                            {isTen && (
                              <a
                                href="#tens-tip"
                                className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary transition-colors duration-150 hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                Ten
                              </a>
                            )}
                          </div>

                          {practiceMode === "hide-english" ? (
                            <div className="flex justify-end">
                              <button
                                type="button"
                                aria-expanded={isRevealed}
                                onClick={() => toggleRevealDigit(number.digit)}
                                className={cn(
                                  "inline-flex min-h-9 items-center gap-1.5 rounded-md border px-2.5 py-1 text-right transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                  isRevealed
                                    ? "border-primary/35 bg-primary/10 text-sm font-medium text-foreground"
                                    : "border-dashed border-border bg-muted/70 text-xs font-semibold text-muted-foreground hover:border-primary/50 hover:text-foreground",
                                )}
                              >
                                {isRevealed ? (
                                  <>
                                    <span key="revealed" className="reveal-unmask">
                                      {englishWord}
                                    </span>
                                    <span className="sr-only">
                                      {" "}
                                      (hide English for {number.digit})
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <Eye
                                      className="size-3.5 shrink-0 text-primary"
                                      aria-hidden="true"
                                    />
                                    Reveal
                                    <span className="sr-only"> English for {number.digit}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          ) : (
                            <span className="text-right text-sm text-muted-foreground">
                              {englishWord}
                            </span>
                          )}
                        </li>
                      );
                    })}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section
        id="tens-tip"
        aria-labelledby="tens-tip-heading"
        className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6"
      >
        <Reveal className="border-y border-primary/25 py-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 id="tens-tip-heading" className="font-serif text-xl text-foreground">
              A small tip
            </h2>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Ten · 10, 20, 30, 40, 50
            </span>
          </div>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Once you know the tens, <em lang="ks">dah</em> (10), <em lang="ks">wuh</em> (20),{" "}
            <em lang="ks">trih</em> (30), <em lang="ks">tsatji</em> (40), and{" "}
            <em lang="ks">pantsah</em> (50), the numbers in between become easier. Many follow
            patterns built from the ones and the tens.
          </p>
        </Reveal>
      </section>

      <Reveal as="section" className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6">
        <div className="border-t border-border pt-5">
          <h2 className="font-serif text-xl text-foreground">Sources</h2>
          <ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>
              Braj B. Kachru, <em>An Introduction to Spoken Kashmiri</em> (University of Illinois,
              1973).
            </li>
            <li>Omniglot: Kashmiri language and numbers page.</li>
            <li>Wiktionary: Kashmiri numerals category.</li>
          </ul>
        </div>
      </Reveal>

      <ReadingTrail
        items={[
          {
            to: "/language",
            title: "Kashmiri language (Koshur)",
            description: "Return to Koshur scripts, starter vocabulary, and everyday phrases.",
          },
          {
            to: "/history",
            title: "History of Kashmir",
            description:
              "Follow the valley's evidence-aware timeline from early settlements to 1947.",
          },
        ]}
      />
    </>
  );
}

const englishWords: Record<number, string> = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
  10: "ten",
  11: "eleven",
  12: "twelve",
  13: "thirteen",
  14: "fourteen",
  15: "fifteen",
  16: "sixteen",
  17: "seventeen",
  18: "eighteen",
  19: "nineteen",
  20: "twenty",
  21: "twenty-one",
  22: "twenty-two",
  23: "twenty-three",
  24: "twenty-four",
  25: "twenty-five",
  26: "twenty-six",
  27: "twenty-seven",
  28: "twenty-eight",
  29: "twenty-nine",
  30: "thirty",
  31: "thirty-one",
  32: "thirty-two",
  33: "thirty-three",
  34: "thirty-four",
  35: "thirty-five",
  36: "thirty-six",
  37: "thirty-seven",
  38: "thirty-eight",
  39: "thirty-nine",
  40: "forty",
  41: "forty-one",
  42: "forty-two",
  43: "forty-three",
  44: "forty-four",
  45: "forty-five",
  46: "forty-six",
  47: "forty-seven",
  48: "forty-eight",
  49: "forty-nine",
  50: "fifty",
};

function toEnglishWord(number: number): string {
  return englishWords[number] ?? String(number);
}
