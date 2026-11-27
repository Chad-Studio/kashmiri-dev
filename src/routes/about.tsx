import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Mail, Scale, ShieldCheck } from "lucide-react";

import { PageIntro } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & Methodology | Kashmiri.dev" },
      {
        name: "description",
        content:
          "How Kashmiri.dev is written, where the information comes from, and how to send a correction.",
      },
      { property: "og:title", content: "About & Methodology | Kashmiri.dev" },
      {
        property: "og:description",
        content:
          "About Kashmiri.dev, our editorial approach, the sources we use, and how to get in touch.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/about" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/about" }],
  }),
  component: AboutPage,
});

const editorialStandards = [
  {
    title: "Plain English",
    description:
      "Short, clear sentences for young readers and English learners, reviewed by a human before publishing.",
    icon: BookOpen,
  },
  {
    title: "Dual-Sourced to 1947",
    description:
      "At least two sources per factual entry. History stops at 1947, and civic guides are education, not legal advice.",
    icon: Scale,
  },
  {
    title: "Zero Ads or Tracking",
    description: "Free to read with no sign-up walls, no ads, and no personal user tracking.",
    icon: ShieldCheck,
  },
] as const;

function AboutPage() {
  return (
    <SiteLayout>
      <PageIntro
        label="About"
        title="About Kashmiri.dev"
        description="Kashmiri.dev is a free educational website about Kashmir, including its history, language, people, and practical learning. It is made for Kashmiri readers, especially in the valley. The site focuses on learning rather than daily news or political commentary, and it does not use ads or tracking."
      />

      <section aria-label="Editorial standards" className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <Reveal>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {editorialStandards.map((standard) => {
              const Icon = standard.icon;
              return (
                <li key={standard.title} className="bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <h2 className="font-serif text-lg text-foreground sm:text-xl">
                      {standard.title}
                    </h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {standard.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </section>

      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col">
          <article className="border-t border-border py-6">
            <h2 className="font-serif text-2xl text-foreground">How we write</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Content is written in simple English so it is easy for young readers and for people
              learning English. Drafts are created with the help of AI and then reviewed by a human
              before publishing. Our language content is being checked by native Kashmiri speakers.
            </p>
          </article>

          <article className="border-t border-border py-6">
            <h2 className="font-serif text-2xl text-foreground">Our sources</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              We try to cite at least two sources for any factual or historical content. Our history
              section covers ancient times up to 1947 only. Civic information on this site is
              general education, not legal advice.
            </p>
          </article>

          <article className="border-y border-border py-6">
            <h2 className="font-serif text-2xl text-foreground">Corrections &amp; suggestions</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              We want to get things right. If you spot a mistake or would like to suggest an
              addition, please email us at{" "}
              <a
                href="mailto:hello@kashmiri.dev"
                className="rounded-sm font-semibold text-primary underline-offset-4 transition-colors duration-150 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                hello@kashmiri.dev
              </a>
              .
            </p>
            <div className="mt-4">
              <Button asChild>
                <a href="mailto:hello@kashmiri.dev">
                  <Mail aria-hidden="true" />
                  Email hello@kashmiri.dev
                </a>
              </Button>
            </div>
          </article>
        </div>

        <p className="tabular-nums mt-5 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground/80">Last reviewed:</span> 21 July 2026
        </p>
      </Reveal>

      <ReadingTrail
        items={[
          {
            to: "/history",
            title: "History (up to 1947)",
            description:
              "Follow Kashmir's timeline from Burzahom to 1947, with evidence labels and myth checks.",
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
