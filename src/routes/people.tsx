import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Link2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PoetLineageStrip } from "@/components/KashmirMotifs";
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
import { crafts, people, type Person } from "@/data/people";

export type PeopleSearch = {
  person?: string;
};

const validPersonIds = new Set(people.map((person) => person.id));

function validatePeopleSearch(search: Record<string, unknown>): PeopleSearch {
  if (typeof search.person === "string") {
    const normalized = search.person.trim();
    if (validPersonIds.has(normalized)) {
      return { person: normalized };
    }
  }
  return {};
}

function getShortName(name: string) {
  return name.split(" (")[0];
}

const craftPlates: Record<string, { src: string; alt: string }> = {
  pashmina: {
    src: "/images/editorial/craft-pashmina.webp",
    alt: "Minimalist editorial illustration of a folded Kashmiri pashmina shawl corner with wooden kani bobbins and a red paisley motif",
  },
  "papier-mache": {
    src: "/images/editorial/craft-papier-mache.webp",
    alt: "Minimalist editorial illustration of a lacquered Kashmiri papier-mâché box decorated with botanical motifs beside a fine artisan brush",
  },
  "walnut-wood": {
    src: "/images/editorial/craft-walnut.webp",
    alt: "Minimalist editorial illustration of carved dark Kashmiri walnut wood with a five-lobed Chinar leaf relief and a carving chisel",
  },
  copperware: {
    src: "/images/editorial/craft-copperware.webp",
    alt: "Minimalist editorial illustration of an engraved Kashmiri copper samovar tea vessel with rising steam",
  },
};

export const Route = createFileRoute("/people")({
  validateSearch: validatePeopleSearch,
  head: () => ({
    meta: [
      { title: "People & Crafts of Kashmir | Kashmiri.dev" },
      {
        name: "description",
        content:
          "Notable Kashmiri poets, mystics, and traditional crafts, a shared heritage of the valley told in simple English.",
      },
      { property: "og:title", content: "People & Crafts of Kashmir | Kashmiri.dev" },
      {
        property: "og:description",
        content: "Lal Ded, Nund Rishi, Habba Khatoon, and the crafts that shaped Kashmir.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/people" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/people" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "People & Crafts of Kashmir",
          description: "Notable Kashmiri poets, mystics, and traditional crafts.",
          inLanguage: "en",
          learningResourceType: "Guide",
          url: "https://www.kashmiri.dev/people",
        }),
      },
      ...people.map((person) => ({
        type: "application/ld+json" as const,
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: person.name,
          description: `${person.tagline} ${person.bio}`,
        }),
      })),
    ],
  }),
  component: PeoplePage,
});

function PeoplePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const dialogBodyRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeIndex = search.person ? people.findIndex((item) => item.id === search.person) : -1;
  const active = activeIndex >= 0 ? people[activeIndex] : null;
  const prevPerson = activeIndex > 0 ? people[activeIndex - 1] : null;
  const nextPerson =
    activeIndex >= 0 && activeIndex < people.length - 1 ? people[activeIndex + 1] : null;

  const [leadPoet, ...otherPoets] = people;

  useEffect(() => {
    dialogBodyRef.current?.scrollTo({ top: 0 });
  }, [active?.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const setPerson = (personId?: string) => {
    void navigate({
      search: personId ? { person: personId } : {},
      replace: true,
      resetScroll: false,
    });
  };

  const stepToPerson = (person: Person) => {
    setCopiedId(null);
    setPerson(person.id);
    dialogBodyRef.current?.scrollTo({ top: 0 });
  };

  const handleCopyLink = async () => {
    if (!active) return;
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/people?person=${encodeURIComponent(active.id)}`
        : `https://www.kashmiri.dev/people?person=${encodeURIComponent(active.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(active.id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const isCopied = Boolean(active && copiedId === active.id);

  return (
    <SiteLayout>
      <PageIntro
        label="People & Crafts"
        title="Voices and hands of Kashmir"
        description="Meet some of the poets and mystics remembered across Kashmir, and learn about crafts that have long been part of life in the valley."
      />

      <section aria-labelledby="poets-heading" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Reveal>
          <SectionHeading
            id="poets-heading"
            title="Poets & mystics"
            description="Ordered chronologically from the 14th to the 20th century. Select any profile to read their biography and sources."
          />
          <div className="mt-5">
            <PoetLineageStrip people={people} activeId={active?.id} onSelectPerson={setPerson} />
          </div>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {leadPoet && (
              <button
                type="button"
                onClick={() => setPerson(leadPoet.id)}
                className="group flex flex-col bg-card p-6 text-left transition-colors duration-150 hover:bg-accent/55 active:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:col-span-2 sm:p-7"
              >
                <div className="flex w-full flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="tabular-nums text-sm font-semibold text-primary">
                      {leadPoet.years}
                    </p>
                    <ArrowRight
                      className="size-4 shrink-0 text-primary/75 transition-[color,transform] duration-150 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-serif text-2xl text-foreground transition-colors duration-150 group-hover:text-primary sm:text-3xl">
                    {leadPoet.name}
                  </h3>
                  <div className="grid gap-3 pt-1 sm:grid-cols-2 sm:gap-6">
                    <p className="text-sm font-medium leading-relaxed text-foreground/90 sm:text-base">
                      {leadPoet.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {leadPoet.whyMatters}
                    </p>
                  </div>
                </div>
              </button>
            )}

            {otherPoets.map((person) => (
              <button
                key={person.id}
                type="button"
                onClick={() => setPerson(person.id)}
                className="group flex flex-col bg-card p-5 text-left transition-colors duration-150 hover:bg-accent/55 active:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-6"
              >
                <div className="w-full">
                  <div className="flex items-center justify-between gap-3">
                    <p className="tabular-nums text-sm font-semibold text-primary">
                      {person.years}
                    </p>
                    <ArrowRight
                      className="size-4 shrink-0 text-primary/75 transition-[color,transform] duration-150 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl text-foreground transition-colors duration-150 group-hover:text-primary">
                    {person.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {person.tagline}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="kashmir-rule" aria-hidden="true" />
      </div>

      <section
        id="crafts"
        aria-labelledby="crafts-heading"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6"
      >
        <Reveal>
          <SectionHeading
            id="crafts-heading"
            title="Crafts of Kashmir"
            description="Four traditional crafts passed down across generations of artisans in the valley."
          />
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            {crafts.map((craft) => {
              const plate = craftPlates[craft.id];
              return (
                <article key={craft.id} className="group flex flex-col gap-4">
                  {plate && (
                    <figure className="editorial-craft-stage overflow-hidden rounded-2xl border border-border/75">
                      <img
                        src={plate.src}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        alt={plate.alt}
                        className="editorial-plate-img block h-auto w-full object-contain"
                      />
                    </figure>
                  )}
                  <div className="flex flex-col gap-2 px-0.5">
                    <h3 className="font-serif text-xl text-foreground sm:text-2xl">{craft.name}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {craft.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>

      <ReadingTrail
        items={[
          {
            to: "/history",
            title: "History of Kashmir",
            description:
              "Follow the timeline from Neolithic settlements to 1947 to see the eras these poets lived in.",
          },
          {
            to: "/watch-listen",
            title: "Watch & Listen",
            description:
              "Hear spoken Koshur, cultural programmes, and traditional Sufiana and folk music archives.",
          },
        ]}
      />

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setPerson(undefined)}>
        <DialogContent className="flex max-h-[85vh] max-w-lg flex-col gap-0 overflow-hidden p-0">
          {active && (
            <>
              <div className="border-b border-border px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl leading-tight">
                    {active.name}
                  </DialogTitle>
                  <DialogDescription className="tabular-nums font-semibold text-primary">
                    {active.years}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="tabular-nums text-xs font-semibold text-muted-foreground">
                    Profile {activeIndex + 1} of {people.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => void handleCopyLink()}
                    >
                      {isCopied ? (
                        <Check className="size-3.5 text-evidence-established" aria-hidden="true" />
                      ) : (
                        <Link2 className="size-3.5" aria-hidden="true" />
                      )}
                      <span>{isCopied ? "Link copied" : "Copy link"}</span>
                    </Button>
                    <span className="sr-only" role="status" aria-live="polite">
                      {isCopied ? `Link to ${active.name} copied to clipboard.` : ""}
                    </span>
                  </div>
                </div>
              </div>

              <div
                ref={dialogBodyRef}
                className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-5 py-4 text-sm sm:px-6"
              >
                <p className="leading-relaxed text-foreground">{active.bio}</p>
                <div>
                  <h3 className="mb-1 font-serif text-base text-foreground">Why they matter</h3>
                  <p className="leading-relaxed text-muted-foreground">{active.whyMatters}</p>
                </div>
                <div>
                  <h3 className="mb-1 font-serif text-base text-foreground">Sources</h3>
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-muted-foreground">
                    {active.sources.map((source) => (
                      <li key={source}>{source}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-border bg-card/60 px-5 py-3.5 sm:px-6">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!prevPerson}
                  onClick={() => prevPerson && stepToPerson(prevPerson)}
                  aria-label={prevPerson ? `Previous poet: ${prevPerson.name}` : "No previous poet"}
                  className="max-w-[48%] justify-start"
                >
                  <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
                  <span className="sm:hidden">Previous</span>
                  <span className="hidden truncate sm:inline">
                    {prevPerson ? getShortName(prevPerson.name) : "Previous"}
                  </span>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!nextPerson}
                  onClick={() => nextPerson && stepToPerson(nextPerson)}
                  aria-label={nextPerson ? `Next poet: ${nextPerson.name}` : "No next poet"}
                  className="max-w-[48%] justify-end"
                >
                  <span className="sm:hidden">Next</span>
                  <span className="hidden truncate sm:inline">
                    {nextPerson ? getShortName(nextPerson.name) : "Next"}
                  </span>
                  <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
