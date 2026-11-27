import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Download, ExternalLink, Film, Link2, Mail, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PageIntro } from "@/components/PageIntro";
import { ReadingTrail } from "@/components/ReadingTrail";
import { Reveal } from "@/components/Reveal";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import {
  videoCategoryLabels,
  videos,
  type AwarenessVideo,
  type VideoCategory,
} from "@/data/videos";

const videosPageUrl = "https://www.kashmiri.dev/videos";
const pageDescription =
  "Watch, download, and share sourced educational motion videos about issues surrounding the Kashmir Valley — including Sheshnag alpine lake, Valley data, and Koshur scripts.";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Awareness & Motion Videos | Kashmiri.dev" },
      { name: "description", content: pageDescription },
      { property: "og:title", content: "Awareness & Motion Videos | Kashmiri.dev" },
      { property: "og:description", content: pageDescription },
      { property: "og:url", content: videosPageUrl },
    ],
    links: [{ rel: "canonical", href: videosPageUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Kashmiri.dev Awareness & Motion Videos",
          description: pageDescription,
          url: videosPageUrl,
          inLanguage: "en",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "VideoObject",
                position: 1,
                name: "Excavation near Sheshnag Alpine Lake: Hydrology, risks & official record",
                description:
                  "Independent multi-expert vertical documentary reel covering the November 2026 excavation controversy near Sheshnag glacial lake (3,590 m, Pahalgam), viral footage, news records, Sentinel-2 Lidder–Jhelum watershed mapping, GLOF risks, alpine ecology, and accountability gaps.",
                thumbnailUrl: "https://www.kashmiri.dev/videos/sheshnag-alpine-lake-poster.webp",
                contentUrl: "https://www.kashmiri.dev/videos/sheshnag-alpine-lake-9x16.mp4",
                duration: "PT1M59S",
              },
              {
                "@type": "VideoObject",
                position: 2,
                name: "Kashmir Valley in Numbers: People, Literacy, Small Businesses & Wi-Fi",
                description:
                  "Census 2011 and NSO 2025 statistics across the ten Kashmir Valley districts.",
                thumbnailUrl: "https://www.kashmiri.dev/videos/kashmir-in-numbers-poster.webp",
                contentUrl: "https://www.kashmiri.dev/videos/kashmir-in-numbers-9x16.mp4",
                duration: "PT32S",
              },
              {
                "@type": "VideoObject",
                position: 3,
                name: "Three Scripts of Kashmir & How Historical Evidence Works",
                description:
                  "Overview of Perso-Arabic, Devanagari, and Sharada scripts alongside pre-1947 source evidence.",
                thumbnailUrl:
                  "https://www.kashmiri.dev/videos/three-scripts-of-kashmir-poster.webp",
                contentUrl: "https://www.kashmiri.dev/videos/three-scripts-of-kashmir-16x9.mp4",
                duration: "PT45S",
              },
            ],
          },
        }),
      },
    ],
  }),
  component: VideosPage,
});

const categoryOrder: VideoCategory[] = ["valley-issues", "data", "language-evidence"];

function useTransientCopy() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopiedId(null);
        timeoutRef.current = null;
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return { copiedId, copyText };
}

function CopyStateButton({
  copied,
  label,
  copiedLabel,
  onClick,
  icon = "copy",
  variant = "outline",
}: {
  copied: boolean;
  label: string;
  copiedLabel: string;
  onClick: () => void;
  icon?: "copy" | "link";
  variant?: "outline" | "secondary";
}) {
  const IdleIcon = icon === "link" ? Link2 : Copy;

  return (
    <Button
      type="button"
      variant={variant}
      size="sm"
      onClick={onClick}
      className={
        copied
          ? "border-evidence-established-border bg-evidence-established-bg text-evidence-established hover:bg-evidence-established-bg"
          : undefined
      }
    >
      <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
        <IdleIcon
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
          {label}
        </span>
        <span
          aria-hidden={!copied}
          className={
            copied
              ? "col-start-1 row-start-1 translate-y-0 opacity-100 transition-[opacity,transform] duration-200 ease-[var(--ease-out-expo)] motion-reduce:transform-none motion-reduce:transition-none"
              : "col-start-1 row-start-1 translate-y-1.5 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-out-quint)] motion-reduce:transform-none motion-reduce:transition-none"
          }
        >
          {copiedLabel}
        </span>
      </span>
    </Button>
  );
}

function VideoCard({
  video,
  copiedId,
  onCopy,
}: {
  video: AwarenessVideo;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const captionCopied = copiedId === `caption-${video.id}`;
  const linkCopied = copiedId === `link-${video.id}`;

  return (
    <article
      id={video.id}
      className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors duration-150 hover:border-primary/40 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-primary">
          <Film className="size-3.5 shrink-0" aria-hidden="true" />
          {videoCategoryLabels[video.category]}
        </span>
        <span className="tabular-nums text-muted-foreground">
          {video.durationLabel} · {video.aspect} · {video.fileSizeLabel}
        </span>
      </div>

      <h3 className="mt-2.5 font-serif text-xl text-foreground sm:text-2xl">{video.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{video.summary}</p>

      <div className="mt-4 flex h-80 items-center justify-center overflow-hidden rounded-xl border border-border bg-[#240d06] p-2">
        <video
          controls
          playsInline
          preload="metadata"
          poster={video.posterUrl}
          aria-label={video.title}
          className={
            video.aspect === "9:16"
              ? "h-full aspect-[9/16] rounded-lg bg-[#240d06] object-contain"
              : "max-h-full w-full aspect-video rounded-lg bg-[#240d06] object-contain"
          }
        >
          <source src={video.videoUrl} type="video/mp4" />
          Your browser does not support video playback. You can download the MP4 below.
        </video>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button asChild size="sm">
          <a href={video.videoUrl} download={video.downloadFilename}>
            <Download aria-hidden="true" />
            Download MP4 ({video.fileSizeLabel})
          </a>
        </Button>
        <CopyStateButton
          copied={captionCopied}
          label="Copy share caption"
          copiedLabel="Caption copied"
          onClick={() => onCopy(`caption-${video.id}`, video.shareCaption)}
        />
        <CopyStateButton
          copied={linkCopied}
          label="Copy link"
          copiedLabel="Link copied"
          icon="link"
          onClick={() => onCopy(`link-${video.id}`, `${videosPageUrl}#${video.id}`)}
        />
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {captionCopied ? `${video.title} share caption copied.` : ""}
        {linkCopied ? `Direct link to ${video.title} copied.` : ""}
      </span>

      <ul className="mt-4 flex flex-col gap-1.5 border-t border-border/80 pt-3.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {video.keyFacts.map((fact) => (
          <li key={fact} className="flex items-start gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span>{fact}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 border-t border-border/80 pt-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Sources ({video.reviewedDate})
        </p>
        <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {video.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm font-semibold text-primary underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{source.label}</span>
                <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | VideoCategory>("all");
  const { copiedId, copyText } = useTransientCopy();

  const featured = videos.find((v) => v.featured) ?? videos[0];
  const libraryVideos =
    selectedCategory === "all"
      ? videos.filter((v) => v.id !== featured.id)
      : videos.filter((v) => v.category === selectedCategory);

  const featuredCaptionCopied = copiedId === `caption-${featured.id}`;
  const featuredLinkCopied = copiedId === `link-${featured.id}`;

  return (
    <SiteLayout>
      <PageIntro
        label="Videos"
        title="Download and share sourced motion reels"
        description="Short, plain-English motion videos built for WhatsApp Status, Reels, and classrooms — balanced, dual-sourced, and kept compact for everyday Valley connections."
      />

      {selectedCategory === "all" ? (
        <Reveal as="section" className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <article
            id={featured.id}
            aria-labelledby="featured-video-title"
            className="grid gap-6 rounded-2xl border border-border bg-card p-5 sm:p-7 lg:grid-cols-[minmax(0,21rem)_1fr] lg:items-start lg:gap-8"
          >
            <div className="mx-auto flex w-full max-w-[21rem] flex-col gap-2">
              <div className="overflow-hidden rounded-xl border border-border bg-[#240d06]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={featured.posterUrl}
                  aria-label={featured.title}
                  className="aspect-[9/16] max-h-[36rem] w-full bg-[#240d06] object-contain"
                >
                  <source src={featured.videoUrl} type="video/mp4" />
                  Your browser does not support video playback. Download the MP4 on this page.
                </video>
              </div>
              <p className="flex items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <Volume2 className="size-3.5 text-primary" aria-hidden="true" />
                  {featured.audioNote}
                </span>
                <span>
                  {featured.aspect} · {featured.durationLabel} · {featured.fileSizeLabel}
                </span>
              </p>
            </div>

            <div className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-primary/10 px-3 py-1 uppercase tracking-wider text-primary">
                  Featured Issue
                </span>
                <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
                  {featured.topicBadge}
                </span>
              </div>

              <h2
                id="featured-video-title"
                className="mt-3 font-serif text-2xl leading-tight text-foreground sm:text-3xl"
              >
                {featured.title}
              </h2>

              <p className="mt-1.5 text-sm font-semibold text-primary">
                {featured.locationOrScope} · Reviewed {featured.reviewedDate}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {featured.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Button asChild>
                  <a href={featured.videoUrl} download={featured.downloadFilename}>
                    <Download aria-hidden="true" />
                    Download MP4 ({featured.fileSizeLabel})
                  </a>
                </Button>
                <CopyStateButton
                  copied={featuredCaptionCopied}
                  label="Copy share caption"
                  copiedLabel="Caption copied"
                  variant="secondary"
                  onClick={() => copyText(`caption-${featured.id}`, featured.shareCaption)}
                />
                <CopyStateButton
                  copied={featuredLinkCopied}
                  label="Copy link"
                  copiedLabel="Link copied"
                  icon="link"
                  onClick={() => copyText(`link-${featured.id}`, `${videosPageUrl}#${featured.id}`)}
                />
              </div>

              <span className="sr-only" role="status" aria-live="polite">
                {featuredCaptionCopied ? `${featured.title} share caption copied.` : ""}
                {featuredLinkCopied ? `Direct link to ${featured.title} copied.` : ""}
              </span>

              <div className="mt-5 border-t border-border pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  What this reel covers
                </h3>
                <ul className="mt-2.5 flex flex-col gap-2 text-sm leading-relaxed text-foreground/90">
                  {featured.keyFacts.map((fact) => (
                    <li key={fact} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Verified sources
                </h3>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm">
                  {featured.sources.map((source) => (
                    <li key={source.url} className="flex flex-wrap items-baseline gap-x-2">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-sm font-semibold text-primary underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>{source.label}</span>
                        <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      <span className="text-xs text-muted-foreground">— {source.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>
      ) : null}

      <Reveal as="section" className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter videos by topic" className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={
                selectedCategory === "all"
                  ? "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-primary bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  : "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold text-foreground transition-[background-color,border-color,color,transform] duration-150 hover:border-primary/50 hover:bg-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              }
            >
              <span>All</span>
              <span className="tabular-nums opacity-80">({videos.length})</span>
            </button>

            {categoryOrder.map((category) => {
              const count = videos.filter((v) => v.category === category).length;
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={
                    isSelected
                      ? "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-primary bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      : "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold text-foreground transition-[background-color,border-color,color,transform] duration-150 hover:border-primary/50 hover:bg-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  }
                >
                  <span>{videoCategoryLabels[category]}</span>
                  <span className="tabular-nums opacity-80">({count})</span>
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="tabular-nums text-sm text-muted-foreground">
            {selectedCategory === "all"
              ? `More educational reels (${libraryVideos.length})`
              : `Showing ${libraryVideos.length} of ${videos.length} · ${videoCategoryLabels[selectedCategory]}`}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {libraryVideos.map((video) => (
            <VideoCard key={video.id} video={video} copiedId={copiedId} onCopy={copyText} />
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-card/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h3 className="font-serif text-lg text-foreground">
              Suggest a Kashmir Valley topic for a future reel
            </h3>
            <p className="text-sm text-muted-foreground">
              Send public environmental, water, heritage, or civic topics with reliable sources.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="shrink-0 self-start sm:self-center"
          >
            <a href="mailto:hello@kashmiri.dev?subject=Video%20topic%20suggestion">
              <Mail aria-hidden="true" />
              Suggest via email
            </a>
          </Button>
        </div>
      </Reveal>

      <ReadingTrail
        items={[
          {
            to: "/stats",
            title: "Kashmir Valley Stats",
            description:
              "Explore the 10-district map, Census 2011 counts, and NSO 2025 economy & telecom data.",
          },
          {
            to: "/civic-guide",
            title: "Civic Guide",
            description:
              "Plain-English explainers on RTI requests, consumer rights, cybercrime 1930, and fact-checking.",
          },
        ]}
      />
    </SiteLayout>
  );
}
