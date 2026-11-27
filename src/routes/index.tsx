import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ChinarMark, ValleyMiniMap } from "@/components/KashmirMotifs";
import { Reveal } from "@/components/Reveal";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kashmiri.dev | Learn Kashmir's history, language, and AI" },
      {
        name: "description",
        content:
          "A simple, calm place to learn about Kashmir: its history, the Kashmiri language, and how to learn with AI. Made for readers in the valley.",
      },
      { property: "og:title", content: "Kashmiri.dev | Learn Kashmir's history, language, and AI" },
      {
        property: "og:description",
        content:
          "A simple, calm place to learn about Kashmir: its history, the Kashmiri language, and how to learn with AI. Made for readers in the valley.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/" }],
  }),
  component: Home,
});

const primaryPaths = [
  {
    to: "/history" as const,
    title: "History",
    desc: "Follow Kashmir's past from its earliest settlements to 1947, with evidence and inherited tradition clearly marked.",
    scope: "Neolithic to 1947",
  },
  {
    to: "/language" as const,
    title: "Language (Koshur)",
    desc: "Begin with scripts, everyday words, simple phrases, and Kashmiri counting.",
    scope: "Scripts & everyday words",
  },
  {
    to: "/learn-ai" as const,
    title: "Learn with AI",
    desc: "Use practical prompts and free tools while learning how to check AI-generated information.",
    scope: "Prompts & AI safety",
  },
];

const secondaryPaths = [
  {
    to: "/stats" as const,
    title: "Stats",
    desc: "Population, literacy, work, households, digital access, and economy figures, with dates and sources.",
    scope: "10 districts · surveys",
  },
  {
    to: "/people" as const,
    title: "People",
    desc: "Poets, mystics, and traditional crafts of the valley.",
    scope: "Poets & crafts",
  },
  {
    to: "/civic-guide" as const,
    title: "Civic Guide",
    desc: "Plain-language guides to everyday rights and public services.",
    scope: "Rights & helplines",
  },
  {
    to: "/videos" as const,
    title: "Videos",
    desc: "Short, sourced awareness reels you can preview and download to share about Kashmir Valley.",
    scope: "Downloadable reels",
  },
];

function AiLatticeMark() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 shrink-0 text-primary/70"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="3" cy="3" r="1.25" />
      <circle cx="8" cy="3" r="1.25" opacity="0.45" />
      <circle cx="13" cy="3" r="1.25" />
      <circle cx="3" cy="8" r="1.25" opacity="0.45" />
      <circle cx="8" cy="8" r="1.4" />
      <circle cx="13" cy="8" r="1.25" opacity="0.45" />
      <circle cx="3" cy="13" r="1.25" />
      <circle cx="8" cy="13" r="1.25" opacity="0.45" />
      <circle cx="13" cy="13" r="1.25" />
    </svg>
  );
}

function renderPrimaryAccent(to: (typeof primaryPaths)[number]["to"]) {
  if (to === "/history") {
    return <ChinarMark className="size-4 shrink-0 text-primary/70" />;
  }
  if (to === "/language") {
    return (
      <span
        lang="ks"
        dir="rtl"
        aria-hidden="true"
        className="text-base leading-none text-primary/80"
      >
        کٲشُر
      </span>
    );
  }
  return <AiLatticeMark />;
}

function Home() {
  return (
    <SiteLayout showHorizon>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-8 sm:px-6 md:pb-14 md:pt-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12">
        <div className="flex max-w-2xl flex-col items-start gap-5">
          <p
            className="animate-editorial-in text-xs font-semibold uppercase tracking-[0.14em] text-primary"
            style={{ animationDelay: "0ms" }}
          >
            A digital reading room for Kashmir
          </p>
          <h1
            className="animate-editorial-in text-balance font-serif text-4xl font-normal leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem]"
            style={{ animationDelay: "55ms" }}
          >
            Learn about Kashmir: its history, language, and people.
          </h1>
          <p
            className="animate-editorial-in max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "110ms" }}
          >
            Clear English, carefully marked sources, and practical study guides made for readers in
            the valley.
          </p>
          <div
            className="animate-editorial-in flex flex-wrap items-center gap-x-6 gap-y-3 pt-1"
            style={{ animationDelay: "160ms" }}
          >
            <Button asChild size="lg">
              <Link to="/history">
                Start with history
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
            <Link
              to="/stats"
              className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground underline-offset-4 transition-colors duration-150 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Explore Valley stats
              <ArrowRight
                className="size-4 text-primary transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <figure
          className="animate-plate-in isolate overflow-hidden rounded-2xl border border-border/75 bg-card"
          style={{ animationDelay: "120ms" }}
        >
          <img
            src="/images/editorial/hero-valley.webp"
            srcSet="/images/editorial/hero-valley-480.webp 480w, /images/editorial/hero-valley.webp 960w"
            sizes="(min-width: 1024px) 520px, 100vw"
            width={960}
            height={640}
            fetchPriority="high"
            decoding="async"
            alt="Minimalist editorial illustration of Kashmir Valley mountains, Dal Lake shikara, and autumn Chinar branch"
            className="editorial-plate-tone block h-auto w-full object-cover"
          />
        </figure>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="kashmir-rule" aria-hidden="true" />
      </div>

      <section
        aria-labelledby="learning-index"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12"
      >
        <Reveal>
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="learning-index" className="font-serif text-3xl text-foreground sm:text-4xl">
              Choose a place to begin
            </h2>
            <p className="text-sm text-muted-foreground">
              Seven paths, built for unhurried reading.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-border">
            <div className="grid gap-px md:grid-cols-3">
              {primaryPaths.map((path) => (
                <Link
                  key={path.to}
                  to={path.to}
                  className="group flex flex-col justify-between gap-5 bg-card p-6 transition-colors duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2">
                        {renderPrimaryAccent(path.to)}
                        <span className="tabular-nums text-xs font-semibold text-primary">
                          {path.scope}
                        </span>
                      </span>
                      <ArrowRight
                        className="size-4 shrink-0 text-primary/80 transition-[color,transform] duration-150 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2.5 font-serif text-2xl text-foreground transition-colors duration-150 group-hover:text-primary">
                      {path.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {path.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-px grid gap-px sm:grid-cols-2 lg:grid-cols-4">
              {secondaryPaths.map((path) => (
                <Link
                  key={path.to}
                  to={path.to}
                  className="group flex flex-col justify-between gap-4 bg-background p-5 transition-colors duration-150 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-6"
                >
                  <div>
                    {path.to === "/stats" ? (
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif text-xl text-foreground transition-colors duration-150 group-hover:text-primary">
                          {path.title}
                        </h3>
                        <ValleyMiniMap className="h-12 w-14 shrink-0" />
                      </div>
                    ) : (
                      <h3 className="font-serif text-xl text-foreground transition-colors duration-150 group-hover:text-primary">
                        {path.title}
                      </h3>
                    )}
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {path.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="tabular-nums text-xs font-medium text-muted-foreground">
                      {path.scope}
                    </span>
                    <ArrowRight
                      className="size-4 shrink-0 text-primary/80 transition-[color,transform] duration-150 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <aside aria-label="Editorial standards" className="mx-auto max-w-6xl px-4 pb-6 pt-2 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Every historical and statistical entry cites independent sources and separates firm
              evidence from scholarly debate and tradition. Timelines stop at 1947, with plain
              English and no daily news.
            </p>
            <Link
              to="/about"
              className="group inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:self-auto"
            >
              About &amp; methodology
              <ArrowRight
                className="size-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </aside>
    </SiteLayout>
  );
}
