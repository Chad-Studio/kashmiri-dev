import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Compass,
  Film,
  Landmark,
  Languages,
  MapPin,
  Scale,
  Sparkles,
  Users,
} from "lucide-react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { prompts } from "@/data/ai";
import { civicExplainers } from "@/data/civic";
import { timeline } from "@/data/history";
import { phrases, vocabulary } from "@/data/language";
import { crafts, people } from "@/data/people";
import { districtStats, getDistrictSlug } from "@/data/stats";
import { videoCategoryLabels, videos } from "@/data/videos";

interface SiteSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const pageDestinations = [
  {
    to: "/" as const,
    label: "Home",
    detail: "Reading room overview and learning paths",
  },
  {
    to: "/history" as const,
    label: "History",
    detail: "Neolithic settlements to 1947 timeline and myth checks",
  },
  {
    to: "/language" as const,
    label: "Language (Koshur)",
    detail: "Scripts, starter words, and everyday phrases",
  },
  {
    to: "/language/numbers" as const,
    label: "Kashmiri Counting 1 to 50",
    detail: "Numbers grouped by tens in Roman transliteration",
  },
  {
    to: "/people" as const,
    label: "People & Crafts",
    detail: "Poets, mystics, and traditional Valley crafts",
  },
  {
    to: "/stats" as const,
    label: "Kashmir Stats",
    detail: "10-district map, Census 2011, and 2023–25 NSO surveys",
  },
  {
    to: "/civic-guide" as const,
    label: "Civic Guide",
    detail: "RTI, consumer rights, cybercrime 1930, and fact-checking",
  },
  {
    to: "/learn-ai" as const,
    label: "Learn with AI",
    detail: "Copyable study prompts, free tools, and AI awareness",
  },
  {
    to: "/videos" as const,
    label: "Videos",
    detail: "Downloadable awareness & motion reels about Kashmir Valley",
  },
  {
    to: "/about" as const,
    label: "About & Methodology",
    detail: "Editorial standards, sources, and corrections",
  },
];

function SearchResults({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();

  const go = (action: () => void) => {
    onClose();
    action();
  };

  return (
    <>
      <CommandInput placeholder="Search eras, Koshur words, districts, or guides…" />
      <CommandList className="max-h-[min(68vh,28rem)]">
        <CommandEmpty>No matching entry found. Try a shorter keyword.</CommandEmpty>

        <CommandGroup heading="Reading room pages">
          {pageDestinations.map((page) => (
            <CommandItem
              key={page.to}
              value={`page ${page.label} ${page.detail}`}
              onSelect={() => go(() => void navigate({ to: page.to }))}
            >
              <Compass className="text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{page.label}</p>
                <p className="truncate text-xs text-muted-foreground">{page.detail}</p>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="History eras (up to 1947)">
          {timeline.map((entry) => (
            <CommandItem
              key={entry.id}
              value={`history ${entry.era} ${entry.years} ${entry.fact}`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/history",
                      search: { era: entry.id },
                    }),
                )
              }
            >
              <Landmark className="text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{entry.era}</p>
                <p className="truncate text-xs text-muted-foreground">{entry.years}</p>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Koshur vocabulary & phrases">
          {vocabulary.map((word) => (
            <CommandItem
              key={`word-${word.koshur}`}
              value={`koshur word ${word.koshur} ${word.english} ${word.note ?? ""}`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/language",
                      search: { q: word.koshur },
                    }),
                )
              }
            >
              <Languages className="text-primary" aria-hidden="true" />
              <div className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
                <span lang="ks" className="font-serif text-base text-foreground">
                  {word.koshur}
                </span>
                <span className="truncate text-xs text-muted-foreground">{word.english}</span>
              </div>
            </CommandItem>
          ))}
          {phrases.map((phrase) => (
            <CommandItem
              key={`phrase-${phrase.koshur}`}
              value={`koshur phrase ${phrase.koshur} ${phrase.english}`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/language",
                      hash: "common-phrases",
                    }),
                )
              }
            >
              <Languages className="text-primary" aria-hidden="true" />
              <div className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
                <span lang="ks" className="truncate font-serif text-base text-foreground">
                  {phrase.koshur}
                </span>
                <span className="truncate text-xs text-muted-foreground">{phrase.english}</span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Valley districts">
          {districtStats.map((district) => (
            <CommandItem
              key={district.id}
              value={`district ${district.name} kashmir valley stats census asuse`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/stats",
                      search: { district: getDistrictSlug(district) },
                      hash: "districts",
                    }),
                )
              }
            >
              <MapPin className="text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{district.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  District profile · map & 2011 / 2025 figures
                </p>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Poets, mystics & crafts">
          {people.map((person) => (
            <CommandItem
              key={person.id}
              value={`person poet ${person.name} ${person.years} ${person.tagline}`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/people",
                      search: { person: person.id },
                    }),
                )
              }
            >
              <Users className="text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{person.name}</p>
                <p className="truncate text-xs text-muted-foreground">{person.tagline}</p>
              </div>
            </CommandItem>
          ))}
          {crafts.map((craft) => (
            <CommandItem
              key={craft.id}
              value={`craft ${craft.name} ${craft.description}`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/people",
                      hash: "crafts",
                    }),
                )
              }
            >
              <BookOpen className="text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{craft.name}</p>
                <p className="truncate text-xs text-muted-foreground">Traditional craft</p>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Civic guides & AI prompts">
          {civicExplainers.map((guide) => (
            <CommandItem
              key={guide.id}
              value={`civic guide ${guide.title} ${guide.summary}`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/civic-guide",
                      hash: guide.id,
                    }),
                )
              }
            >
              <Scale className="text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{guide.title}</p>
                <p className="truncate text-xs text-muted-foreground">Civic Guide</p>
              </div>
            </CommandItem>
          ))}
          {prompts.map((prompt) => (
            <CommandItem
              key={prompt.id}
              value={`ai prompt ${prompt.title} ${prompt.goal}`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/learn-ai",
                      hash: prompt.id,
                    }),
                )
              }
            >
              <Sparkles className="text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{prompt.title}</p>
                <p className="truncate text-xs text-muted-foreground">AI prompt recipe</p>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Awareness & motion videos">
          {videos.map((video) => (
            <CommandItem
              key={video.id}
              value={`video ${video.title} ${video.subtitle} ${video.locationOrScope} ${video.topicBadge}`}
              onSelect={() =>
                go(
                  () =>
                    void navigate({
                      to: "/videos",
                      hash: video.id,
                    }),
                )
              }
            >
              <Film className="text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{video.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {videoCategoryLabels[video.category]} · {video.durationLabel} ·{" "}
                  {video.fileSizeLabel}
                </p>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
      <div className="hidden items-center justify-between border-t border-border/80 bg-muted/40 px-3 py-2 text-[11px] text-muted-foreground sm:flex">
        <span>↑↓ Navigate · ↵ Open</span>
        <span>Esc to close</span>
      </div>
    </>
  );
}

export function SiteSearch({ open, onOpenChange }: SiteSearchProps) {
  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search Kashmiri.dev"
      description="Quickly jump to history eras, Kashmiri vocabulary, Valley districts, poets, or civic guides."
    >
      {open ? <SearchResults onClose={() => onOpenChange(false)} /> : null}
    </CommandDialog>
  );
}
