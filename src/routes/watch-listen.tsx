import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Headphones, Mic, Tv } from "lucide-react";
import { useState } from "react";

import { PageIntro } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { SiteLayout } from "@/components/SiteLayout";
import { media, type MediaType } from "@/data/media";

export const Route = createFileRoute("/watch-listen")({
  head: () => ({
    meta: [
      { title: "Watch & Listen | Kashmiri.dev" },
      {
        name: "description",
        content:
          "A curated list of educational podcasts, channels, and audio resources about Kashmiri history, culture, and language.",
      },
      { property: "og:title", content: "Watch & Listen | Kashmiri.dev" },
      {
        property: "og:description",
        content: "Podcasts, YouTube channels, and audio archives to learn about Kashmir.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/watch-listen" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/watch-listen" }],
  }),
  component: WatchListenPage,
});

const typeMeta: Record<MediaType, { label: string; icon: typeof Tv }> = {
  podcast: { label: "Podcast", icon: Mic },
  channel: { label: "Channel", icon: Tv },
  audio: { label: "Audio", icon: Headphones },
};

function getHostDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

const availableTypes = Array.from(new Set(media.map((item) => item.type)));

function WatchListenPage() {
  const [selectedType, setSelectedType] = useState<"all" | MediaType>("all");

  const visibleMedia =
    selectedType === "all" ? media : media.filter((item) => item.type === selectedType);

  return (
    <SiteLayout>
      <PageIntro
        label="Watch & Listen"
        title="Learn by watching and listening"
        description="A growing selection of podcasts, videos, and audio archives about Kashmiri history, culture, and language."
      >
        <p className="text-sm italic text-muted-foreground">
          We are still adding to this list and plan to open suggestions soon.
        </p>
      </PageIntro>

      <Reveal as="section" className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        {availableTypes.length > 1 ? (
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter resources by format"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                aria-pressed={selectedType === "all"}
                onClick={() => setSelectedType("all")}
                className={
                  selectedType === "all"
                    ? "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-primary bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    : "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold text-foreground transition-[background-color,border-color,color] duration-150 hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                }
              >
                <span>All</span>
                <span className="tabular-nums opacity-80">({media.length})</span>
              </button>

              {availableTypes.map((type) => {
                const meta = typeMeta[type];
                const Icon = meta.icon;
                const count = media.filter((item) => item.type === type).length;
                const isSelected = selectedType === type;

                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedType(type)}
                    className={
                      isSelected
                        ? "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-primary bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        : "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold text-foreground transition-[background-color,border-color,color] duration-150 hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    }
                  >
                    <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{meta.label}</span>
                    <span className="tabular-nums opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>

            <p aria-live="polite" className="tabular-nums text-sm text-muted-foreground">
              Showing {visibleMedia.length} of {media.length}{" "}
              {media.length === 1 ? "resource" : "resources"}
              {selectedType !== "all" ? ` · ${typeMeta[selectedType].label}` : ""}
            </p>
          </div>
        ) : null}

        <ul className="divide-y divide-border border-y border-border">
          {visibleMedia.map((item) => {
            const meta = typeMeta[item.type];
            const TypeIcon = meta.icon;
            const domain = getHostDomain(item.url);

            return (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group -mx-3 block rounded-xl px-3 py-6 transition-colors duration-150 hover:bg-card/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                      <TypeIcon className="size-3.5 shrink-0" aria-hidden="true" />
                      {meta.label}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 group-hover:text-primary">
                      <span>{domain}</span>
                      <ExternalLink
                        className="size-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-xl text-foreground transition-colors duration-150 group-hover:text-primary sm:text-2xl">
                    {item.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </h2>

                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.oneLiner}
                  </p>

                  <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
                    <span className="font-semibold text-foreground/80">Topic:</span> {item.topic}
                  </p>
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <ReadingTrail
        items={[
          {
            to: "/language",
            title: "Language (Koshur)",
            description:
              "Explore Kashmiri scripts, starter vocabulary, loanword origins, and everyday phrases.",
          },
          {
            to: "/people",
            title: "People & Crafts",
            description:
              "Read profiles of Kashmiri poets and mystics, alongside traditional crafts of the valley.",
          },
        ]}
      />
    </SiteLayout>
  );
}
