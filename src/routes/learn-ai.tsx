import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  ShieldAlert,
} from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";

import { PageIntro, SectionHeading } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { awareness, prompts, tools } from "@/data/ai";

export const Route = createFileRoute("/learn-ai")({
  head: () => ({
    meta: [
      { title: "Learn with AI | Kashmiri.dev" },
      {
        name: "description",
        content:
          "Ready-to-use AI prompts for study, English, coding, and CVs. Plus free tools and AI safety tips.",
      },
      { property: "og:title", content: "Learn with AI | Kashmiri.dev" },
      {
        property: "og:description",
        content:
          "Use AI safely to learn faster, with prompts, tools, and ways to spot fake AI content.",
      },
      { property: "og:url", content: "https://www.kashmiri.dev/learn-ai" },
    ],
    links: [{ rel: "canonical", href: "https://www.kashmiri.dev/learn-ai" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Learn with AI",
          description: "AI prompts, free tools, and safety tips for learning with AI.",
          inLanguage: "en",
          learningResourceType: "Guide",
          url: "https://www.kashmiri.dev/learn-ai",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: awareness.map((item) => ({
            "@type": "Question",
            name: item.title,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${item.body} Tips: ${item.tips.join(" ")}`,
            },
          })),
        }),
      },
    ],
  }),
  component: LearnAI,
});

const awarenessIcons = [AlertTriangle, Eye, ShieldAlert] as const;

function getAwarenessIcon(title: string, index: number) {
  const normalized = title.toLowerCase();
  if (normalized.includes("hallucination")) return AlertTriangle;
  if (normalized.includes("deepfake")) return Eye;
  if (normalized.includes("fake news") || normalized.includes("rumour")) return ShieldAlert;
  return awarenessIcons[index % awarenessIcons.length];
}

function renderPromptWithPlaceholders(prompt: string) {
  return prompt.split(/(\[[^\]]+\])/g).map((part, index) => {
    if (part.startsWith("[") && part.endsWith("]") && part.length > 2) {
      return (
        <span
          key={`${index}-${part}`}
          className="rounded bg-primary/12 px-1 py-0.5 font-semibold text-primary"
        >
          {part}
        </span>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function LearnAI() {
  return (
    <SiteLayout>
      <PageIntro
        label="Learn with AI"
        title="Use AI as a learning tool"
        description="AI can help you study, practise writing, or work through a coding problem. Here are a few prompts to start with, some useful tools, and advice for checking what AI gives you."
      />

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <SectionHeading
          title="Learn anything with AI"
          description="Copy a prompt below and replace the highlighted brackets with your own details."
        />
        <Reveal className="mt-5 grid gap-4 sm:grid-cols-2">
          {prompts.map((prompt) => (
            <PromptCard
              key={prompt.id}
              id={prompt.id}
              title={prompt.title}
              goal={prompt.goal}
              prompt={prompt.prompt}
            />
          ))}
        </Reveal>
      </section>

      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <SectionHeading title="Free AI tools worth trying" />
        <ul className="mt-5 divide-y divide-border border-y border-border">
          {tools.map((tool) => (
            <li
              key={tool.name}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm font-serif text-lg font-semibold text-primary transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{tool.name}</span>
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <span className="text-sm text-muted-foreground sm:max-w-md sm:text-right">
                {tool.goodAt}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Most of these tools offer a free plan. Before sharing personal information, it is worth
          checking the tool&apos;s privacy notice.
        </p>
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <SectionHeading
          title="AI awareness"
          description="Simple habits to help you verify AI answers, videos, and viral forwards."
        />
        <div className="mt-6 divide-y divide-border border-y border-border">
          {awareness.map((item, index) => {
            const Icon = getAwarenessIcon(item.title, index);
            return (
              <article key={item.title} className="py-7">
                <div className="flex items-start gap-3.5">
                  <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-xl text-foreground sm:text-2xl">{item.title}</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.body}
                    </p>
                    <ul className="mt-4 flex max-w-3xl flex-col gap-2.5 text-sm leading-relaxed text-foreground/90 sm:text-base">
                      {item.tips.map((tip) => (
                        <li key={tip} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-1 size-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>

      <ReadingTrail
        items={[
          {
            to: "/civic-guide",
            title: "Civic Guide",
            description:
              "Step-by-step guides to RTI, consumer rights, cybercrime helpline 1930, and fact-checking.",
          },
          {
            to: "/watch-listen",
            title: "Watch & Listen",
            description:
              "Curated channels and audio archives to hear Kashmiri language, poetry, and music.",
          },
        ]}
      />
    </SiteLayout>
  );
}

function PromptCard({
  id,
  title,
  goal,
  prompt,
}: {
  id: string;
  title: string;
  goal: string;
  prompt: string;
}) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      id={id}
      className="flex flex-col rounded-xl border border-border bg-card p-5 transition-colors duration-150 ease-[var(--ease-out-quint)] hover:border-primary/35 sm:p-6"
    >
      <h3 className="font-serif text-2xl text-foreground">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{goal}</p>
      <pre className="mt-4 flex-1 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 font-mono text-sm leading-relaxed text-foreground/90">
        {renderPromptWithPlaceholders(prompt)}
      </pre>
      <Button
        type="button"
        onClick={copy}
        variant="secondary"
        size="sm"
        className={
          copied
            ? "mt-4 self-start border border-evidence-established-border bg-evidence-established-bg text-evidence-established hover:bg-evidence-established-bg"
            : "mt-4 self-start border border-transparent"
        }
      >
        <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
          <Copy
            className={
              copied
                ? "absolute size-3.5 scale-75 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
                : "absolute size-3.5 scale-100 opacity-100 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
            }
            aria-hidden="true"
          />
          <Check
            className={
              copied
                ? "absolute size-3.5 scale-100 opacity-100 transition-[opacity,transform] duration-200 ease-[var(--ease-out-expo)] motion-reduce:transform-none motion-reduce:transition-none"
                : "absolute size-3.5 scale-75 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
            }
            aria-hidden="true"
          />
        </span>
        <span className="relative inline-grid items-center overflow-hidden">
          <span
            aria-hidden={copied}
            className={
              copied
                ? "col-start-1 row-start-1 -translate-y-1.5 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
                : "col-start-1 row-start-1 translate-y-0 opacity-100 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
            }
          >
            Copy prompt
          </span>
          <span
            aria-hidden={!copied}
            className={
              copied
                ? "col-start-1 row-start-1 translate-y-0 opacity-100 transition-[opacity,transform] duration-200 ease-[var(--ease-out-expo)] motion-reduce:transform-none motion-reduce:transition-none"
                : "col-start-1 row-start-1 translate-y-1.5 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
            }
          >
            Copied
          </span>
        </span>
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${title} prompt copied to clipboard.` : ""}
      </span>
    </article>
  );
}
