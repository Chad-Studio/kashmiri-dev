import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ExternalLink,
  FileText,
  Info,
  PhoneCall,
  SearchCheck,
  ShieldAlert,
} from "lucide-react";

import { PageIntro } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { SiteLayout } from "@/components/SiteLayout";
import { civicExplainers } from "@/data/civic";

export const Route = createFileRoute("/civic-guide")({
  head: () => ({
    meta: [
      { title: "Civic Guide | Kashmiri.dev" },
      {
        name: "description",
        content:
          "Plain-language guides to RTI, consumer rights, cybercrime reporting, and spotting fake news. Educational, not legal advice.",
      },
      { property: "og:title", content: "Civic Guide | Kashmiri.dev" },
      {
        property: "og:description",
        content: "Simple explainers of long-standing civic rights and services in India.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/civic-guide" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/civic-guide" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Civic Guide",
          description: "Plain-language guides to civic rights and services in India.",
          inLanguage: "en",
          learningResourceType: "Guide",
          url: "https://www.kashmiri.dev/civic-guide",
        }),
      },
    ],
  }),
  component: CivicGuidePage,
});

const quickJumpItems = [
  {
    href: "#cybercrime",
    label: "Cyber financial fraud",
    detail: "1930 · cybercrime.gov.in",
    sectionLabel: "How to report cybercrime",
    icon: ShieldAlert,
  },
  {
    href: "#consumer",
    label: "National Consumer Helpline",
    detail: "1915",
    sectionLabel: "Your consumer rights",
    icon: PhoneCall,
  },
  {
    href: "#rti",
    label: "RTI Portal",
    detail: "rtionline.gov.in",
    sectionLabel: "How to file an RTI",
    icon: FileText,
  },
  {
    href: "#verify-news",
    label: "PIB Fact Check",
    detail: "factcheck.pib.gov.in",
    sectionLabel: "Check if news is real",
    icon: SearchCheck,
  },
] as const;

const DOMAIN_PATTERN = /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

function parseCivicSource(source: string): { label: string; domain?: string; href?: string } {
  const separator = " — ";
  const lastIndex = source.lastIndexOf(separator);
  if (lastIndex === -1) {
    return { label: source };
  }

  const label = source.slice(0, lastIndex).trim();
  const trailing = source.slice(lastIndex + separator.length).trim();

  if (DOMAIN_PATTERN.test(trailing)) {
    return {
      label,
      domain: trailing,
      href: `https://${trailing}`,
    };
  }

  return { label: source };
}

function formatDate(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function CivicGuidePage() {
  return (
    <SiteLayout>
      <PageIntro
        label="Civic Guide"
        title="A practical guide to everyday rights"
        description="Plain-language information about a few rights and public services you may need in everyday life. It is a general guide, not legal advice."
      >
        <p className="flex max-w-fit items-center gap-2 border-t border-border/70 pt-3 text-xs text-muted-foreground">
          <Info className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span>General educational information only — not legal advice.</span>
        </p>
      </PageIntro>

      <section
        aria-label="Quick helplines and guide index"
        className="mx-auto max-w-6xl px-4 pb-8 sm:px-6"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-serif text-xl text-foreground sm:text-2xl">
            Quick helplines &amp; guide index
          </h2>
          <p className="text-sm text-muted-foreground">Jump directly to a step-by-step guide</p>
        </div>

        <Reveal>
          <nav aria-label="Jump to a civic guide" className="mt-4">
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {quickJumpItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href} className="flex bg-card">
                    <a
                      href={item.href}
                      className="group flex min-h-11 w-full flex-col justify-between gap-4 bg-card p-5 transition-colors duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                          <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span className="text-sm font-semibold text-foreground">
                            {item.label}
                          </span>
                        </div>
                        <p className="tabular-nums text-sm font-semibold text-primary">
                          {item.detail}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-border/75 pt-2.5 text-xs text-muted-foreground">
                        <span>{item.sectionLabel}</span>
                        <ArrowDown
                          className="size-3.5 shrink-0 text-primary transition-transform duration-150 group-hover:translate-y-0.5 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Reveal>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col px-4 pb-10 sm:px-6">
        {civicExplainers.map((explainer, index) => (
          <Reveal key={explainer.id}>
            <article
              id={explainer.id}
              className={
                index === 0
                  ? "border-t border-border pb-8 pt-6 sm:pb-10 sm:pt-6"
                  : "border-t border-border py-8 sm:py-10"
              }
            >
              <h2 className="font-serif text-2xl text-foreground sm:text-3xl">{explainer.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {explainer.summary}
              </p>

              <ol className="mt-6 flex max-w-3xl flex-col gap-3.5 text-sm text-foreground/90 sm:text-base">
                {explainer.steps.map((step, stepIndex) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-xs font-semibold tabular-nums text-primary"
                    >
                      {String(stepIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-7 max-w-3xl">
                <h3 className="font-serif text-lg text-foreground">Sources</h3>
                <ul className="mt-2 flex flex-col gap-1 text-sm leading-relaxed text-muted-foreground">
                  {explainer.sources.map((source) => {
                    const parsed = parseCivicSource(source);
                    return (
                      <li
                        key={source}
                        className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 tabular-nums"
                      >
                        <span
                          aria-hidden="true"
                          className="me-1 size-1.5 shrink-0 rounded-full bg-primary/60"
                        />
                        {parsed.href && parsed.domain ? (
                          <>
                            <span>{parsed.label} —</span>
                            <a
                              href={parsed.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-1 rounded-sm font-semibold text-primary underline-offset-4 transition-colors duration-150 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <span>{parsed.domain}</span>
                              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          </>
                        ) : (
                          <span className="py-2">{parsed.label}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <dl className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-foreground/80">Published:</dt>
                  <dd className="tabular-nums">{formatDate(explainer.publishedDate)}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-foreground/80">Last reviewed:</dt>
                  <dd className="tabular-nums">{formatDate(explainer.lastReviewedDate)}</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </section>

      <ReadingTrail
        items={[
          {
            to: "/learn-ai",
            title: "Learn with AI",
            description:
              "Copyable study prompts, free tools, and practical tips for checking AI answers.",
          },
          {
            to: "/stats",
            title: "Kashmir Stats",
            description:
              "Explore official 10-district Valley data from Census 2011 and 2023–25 NSO surveys.",
          },
        ]}
      />
    </SiteLayout>
  );
}
