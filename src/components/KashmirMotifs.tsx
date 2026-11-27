import { RotateCcw } from "lucide-react";
import { useState } from "react";

import type { EvidenceStatus, TimelineEntry } from "@/data/history";
import type { Person } from "@/data/people";
import { cn } from "@/lib/utils";

export function PirPanjalHorizon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 64"
      fill="none"
      aria-hidden="true"
      className={cn("block h-10 w-full text-border sm:h-12", className)}
    >
      <path
        d="M0 53 L118 41 L204 47 L312 24 L416 40 L536 16 L652 38 L764 21 L882 39 L1018 28 L1116 44 L1200 39"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="kashmir-draw"
      />
      <path
        d="M0 57 L92 50 L188 53 L286 35 L378 46 L484 29 L598 44 L710 31 L824 47 L952 34 L1068 48 L1200 45"
        stroke="currentColor"
        strokeOpacity="0.72"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="kashmir-draw"
        style={{ animationDelay: "90ms" }}
      />
      <path
        d="M0 60 C190 56 320 51 482 54 C644 57 810 49 980 55 C1068 58 1138 56 1200 54"
        stroke="var(--primary)"
        strokeOpacity="0.34"
        strokeWidth="1.25"
        strokeLinecap="round"
        pathLength={1}
        className="kashmir-draw"
        style={{ animationDelay: "180ms" }}
      />
    </svg>
  );
}

export function ChinarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
    >
      <path d="M12 2.5 L14.1 7.6 L19.2 6.2 L16.3 10.9 L20.8 13.8 L15.4 15.2 L16.2 17.8 L12 16.2 L7.8 17.8 L8.6 15.2 L3.2 13.8 L7.7 10.9 L4.8 6.2 L9.9 7.6 Z" />
      <path d="M12 21.5 V8.2" />
    </svg>
  );
}

export function ValleyMiniMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      aria-hidden="true"
      className={cn("block h-auto w-14 text-border", className)}
    >
      <path
        d="M27 3 L32 5 L39 7 L47 10 L52 14 L53 18 L57 22 L60 24 L58 28 L55 31 L56 38 L58 45 L57 50 L54 53 L50 50 L43 49 L36 50 L29 49 L28 46 L29 43 L27 40 L25 36 L22 34 L19 32 L16 29 L9 30 L8 28 L10 25 L10 21 L4 18 L7 15 L9 10 L11 6 L16 6 L19 4 L24 3 Z"
        vectorEffect="non-scaling-stroke"
        strokeWidth={0.9}
        fill="color-mix(in srgb, var(--foreground) 3%, transparent)"
        stroke="currentColor"
        strokeOpacity={0.9}
        strokeLinejoin="round"
      />
      <path
        d="M27 3 L26 12 L28 21 L33 27 M11 23 L22 21 L28 21 M35 25 L36 20 L44 17 L53 18 M25 36 L28 33 L33 27 M29 43 L34 40 L37 36 L39 31 M34 40 L40 39 L44 41 M46 28 L49 34 L46 39 L44 41 L46 46 L47 49"
        vectorEffect="non-scaling-stroke"
        strokeWidth={0.75}
        fill="none"
        stroke="currentColor"
        strokeOpacity={0.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33 27 L37 24 L42 25 L46 27 L46 29 L42 30 L39 31 L35 31 Z"
        vectorEffect="non-scaling-stroke"
        strokeWidth={1.15}
        fill="color-mix(in srgb, var(--primary) 28%, transparent)"
        stroke="var(--primary)"
        strokeOpacity={0.85}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScriptSpecimenVisual({
  scriptName,
  replayToken = 0,
  disableHoverReplay = false,
}: {
  scriptName: string;
  replayToken?: number;
  disableHoverReplay?: boolean;
}) {
  const [localReplay, setLocalReplay] = useState(0);
  const triggerReplay = () => setLocalReplay((prev) => prev + 1);
  const animKey = `${scriptName}-${replayToken + localReplay}`;

  const buttonClassName =
    "group/specimen mb-4 flex min-h-24 w-full cursor-pointer flex-col justify-between gap-3 rounded-sm border-b border-border/75 pb-4 text-left transition-[border-color,transform] duration-150 ease-[var(--ease-out-quint)] hover:border-primary/45 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background";

  const replayCue = (
    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors duration-150 group-hover/specimen:text-primary">
      <RotateCcw
        className="size-3 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover/specimen:-rotate-45 motion-reduce:transform-none"
        aria-hidden="true"
      />
      Replay
    </span>
  );

  if (scriptName === "Perso-Arabic") {
    return (
      <button
        type="button"
        onClick={triggerReplay}
        onPointerEnter={(event) => {
          if (!disableHoverReplay && event.pointerType === "mouse") {
            triggerReplay();
          }
        }}
        aria-label="Replay Perso-Arabic script calligraphy animation"
        className={buttonClassName}
      >
        <div className="flex flex-col items-start gap-1">
          <div className="inline-grid items-center">
            <span
              aria-hidden="true"
              dir="rtl"
              className="col-start-1 row-start-1 select-none px-1 py-1 font-serif text-3xl leading-none text-foreground/15"
            >
              کٲشُر
            </span>
            <span
              key={animKey}
              dir="rtl"
              lang="ks"
              className="script-sweep-rtl col-start-1 row-start-1 px-1 py-1 font-serif text-3xl leading-none text-foreground"
            >
              کٲشُر
            </span>
          </div>
          <svg viewBox="0 0 88 10" fill="none" aria-hidden="true" className="h-2.5 w-[5.5rem]">
            <path
              d="M84 4 C64 7.5 32 7.5 4 4"
              stroke="var(--primary)"
              strokeOpacity="0.22"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              key={`${animKey}-stroke`}
              d="M84 4 C64 7.5 32 7.5 4 4"
              stroke="var(--primary)"
              strokeOpacity="0.82"
              strokeWidth="1.4"
              strokeLinecap="round"
              pathLength={1}
              className="kashmir-draw kashmir-draw-now"
              style={{ animationDelay: "140ms" }}
            />
          </svg>
        </div>
        <div className="flex w-full items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">← Right to left</span>
          {replayCue}
        </div>
      </button>
    );
  }

  if (scriptName === "Devanagari") {
    return (
      <button
        type="button"
        onClick={triggerReplay}
        onPointerEnter={(event) => {
          if (!disableHoverReplay && event.pointerType === "mouse") {
            triggerReplay();
          }
        }}
        aria-label="Replay Devanagari script calligraphy animation"
        className={buttonClassName}
      >
        <div className="flex flex-col items-start gap-0.5">
          <svg viewBox="0 0 88 10" fill="none" aria-hidden="true" className="h-2.5 w-[5.5rem]">
            <path
              d="M4 5 H84 M44 5 V8.5"
              stroke="var(--primary)"
              strokeOpacity="0.22"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              key={`${animKey}-stroke`}
              d="M4 5 H84 M44 5 V8.5"
              stroke="var(--primary)"
              strokeOpacity="0.82"
              strokeWidth="1.4"
              strokeLinecap="round"
              pathLength={1}
              className="kashmir-draw kashmir-draw-now"
            />
          </svg>
          <div className="inline-grid items-center">
            <span
              aria-hidden="true"
              className="col-start-1 row-start-1 select-none px-1 py-1 font-serif text-3xl leading-none text-foreground/15"
            >
              कॉशुर
            </span>
            <span
              key={animKey}
              lang="ks-Deva"
              className="script-sweep-ltr col-start-1 row-start-1 px-1 py-1 font-serif text-3xl leading-none text-foreground"
              style={{ animationDelay: "90ms" }}
            >
              कॉशुर
            </span>
          </div>
        </div>
        <div className="flex w-full items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">→ Left to right</span>
          {replayCue}
        </div>
      </button>
    );
  }

  if (scriptName === "Sharada") {
    return (
      <button
        type="button"
        onClick={triggerReplay}
        onPointerEnter={(event) => {
          if (!disableHoverReplay && event.pointerType === "mouse") {
            triggerReplay();
          }
        }}
        aria-label="Replay Sharada script stroke-draw animation"
        className={buttonClassName}
      >
        <svg
          viewBox="0 0 92 38"
          fill="none"
          aria-hidden="true"
          className="h-10 w-[5.75rem] text-foreground"
        >
          {/* Faint manuscript guide beneath the animated Sharada ink strokes */}
          <g className="text-foreground/15">
            <path
              d="M8 9 H40 M24 9 V30 M13 15 C13 24 20 28 28 24 C34 21 36 15 31 14 C27 13 24 18 29 22 C33 25 38 27 42 29"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M52 9 H82 M56 14 C56 21 63 23 68 18 C72 14 72 9 72 9 V29 M64 23 C69 24 75 27 80 30"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          {/* Classical Sharada head-stroke and curved manuscript ligature motif */}
          <g key={animKey}>
            <path
              d="M8 9 H40 M24 9 V30 M13 15 C13 24 20 28 28 24 C34 21 36 15 31 14 C27 13 24 18 29 22 C33 25 38 27 42 29"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              className="kashmir-draw kashmir-draw-now"
            />
            <path
              d="M52 9 H82 M56 14 C56 21 63 23 68 18 C72 14 72 9 72 9 V29 M64 23 C69 24 75 27 80 30"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              className="kashmir-draw kashmir-draw-now"
              style={{ animationDelay: "140ms" }}
            />
          </g>
        </svg>
        <div className="flex w-full items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">
            c. 8th century · Birch bark &amp; stone
          </span>
          {replayCue}
        </div>
      </button>
    );
  }

  return (
    <div className="mb-4 flex min-h-24 flex-col justify-between gap-3 border-b border-border/75 pb-4">
      <p className="font-serif text-2xl leading-none text-foreground">{scriptName}</p>
      <p className="text-xs text-muted-foreground">Kashmiri script</p>
    </div>
  );
}

const timelineAnchorYears: Record<string, number> = {
  neolithic: -3000,
  "buddhist-kashmir": -250,
  karkota: 625,
  nilamata: 650,
  utpala: 855,
  lohara: 1003,
  kalhana: 1149,
  shahmir: 1339,
  budshah: 1420,
  chak: 1561,
  mughal: 1586,
  afghan: 1753,
  sikh: 1819,
  dogra: 1900,
};

function getAnchorYear(entry: TimelineEntry, index: number): number {
  const mapped = timelineAnchorYears[entry.id];
  if (mapped !== undefined) return mapped;
  const ceMatch = entry.years.match(/(\d{3,4})\s*CE/i);
  if (ceMatch) return Number(ceMatch[1]);
  const bceMatch = entry.years.match(/(\d{3,4})\s*BCE/i);
  if (bceMatch) return -Number(bceMatch[1]);
  return -2000 + index * 300;
}

const evidenceNodeClasses: Record<EvidenceStatus, string> = {
  established: "bg-evidence-established border-evidence-established",
  debated: "bg-evidence-debated border-evidence-debated",
  tradition: "bg-evidence-tradition border-evidence-tradition",
};

export function HistorySpanVisual({
  entries,
  activeEvidence,
  onSelectEra,
}: {
  entries: TimelineEntry[];
  activeEvidence?: EvidenceStatus;
  onSelectEra: (id: string) => void;
}) {
  const [inspectedId, setInspectedId] = useState<string | null>(null);

  const sorted = [...entries]
    .map((entry, idx) => ({ entry, year: getAnchorYear(entry, idx) }))
    .sort((a, b) => a.year - b.year);

  const minYear = -3000;
  const maxYear = 1947;
  const minPos = 3;
  const maxPos = 97;
  const minGap = sorted.length > 1 ? Math.min(4.6, (maxPos - minPos) / (sorted.length - 1)) : 0;

  const rawPositions = sorted.map(({ year }) => {
    const linear = Math.min(1, Math.max(0, (year - minYear) / (maxYear - minYear)));
    return minPos + linear * (maxPos - minPos);
  });

  for (let i = 1; i < rawPositions.length; i += 1) {
    if (rawPositions[i] - rawPositions[i - 1] < minGap) {
      rawPositions[i] = rawPositions[i - 1] + minGap;
    }
  }
  for (let i = rawPositions.length - 1; i >= 0; i -= 1) {
    const ceiling = i === rawPositions.length - 1 ? maxPos : rawPositions[i + 1] - minGap;
    if (rawPositions[i] > ceiling) {
      rawPositions[i] = ceiling;
    }
  }

  const nodes = sorted.map(({ entry }, idx) => ({
    entry,
    leftPercent: rawPositions[idx] ?? minPos,
  }));

  const inspectedNode = nodes.find((item) => item.entry.id === inspectedId)?.entry ?? null;

  return (
    <div className="pt-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-xs font-semibold tabular-nums text-muted-foreground">
          3000 BCE → 1947 CE
        </p>
        <p className="min-h-5 truncate text-xs text-muted-foreground" aria-live="polite">
          {inspectedNode ? (
            <>
              <span className="font-semibold text-foreground">{inspectedNode.era}</span>
              {" · "}
              <span className="tabular-nums">{inspectedNode.years}</span>
            </>
          ) : (
            "Select any era marker to open details"
          )}
        </p>
      </div>

      <div
        role="group"
        aria-label="Chronological span of Kashmir history from 3000 BCE to 1947 CE"
        className="relative mt-2 h-11"
        onMouseLeave={() => setInspectedId(null)}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border"
        />
        {nodes.map(({ entry, leftPercent }) => {
          const isMatch = !activeEvidence || entry.status === activeEvidence;
          const dotColor = entry.status
            ? evidenceNodeClasses[entry.status]
            : "bg-primary/75 border-primary/75";
          const isInspected = inspectedId === entry.id;

          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => onSelectEra(entry.id)}
              onMouseEnter={() => setInspectedId(entry.id)}
              onFocus={() => setInspectedId(entry.id)}
              onBlur={() => setInspectedId((prev) => (prev === entry.id ? null : prev))}
              aria-label={`${entry.era} (${entry.years})`}
              style={{ left: `${leftPercent}%` }}
              className={cn(
                "group absolute top-1/2 flex min-h-11 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-8",
                isMatch ? "opacity-100" : "opacity-25 hover:opacity-75",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block size-2.5 rounded-full border transition-transform duration-150 group-hover:scale-125 motion-reduce:transform-none",
                  dotColor,
                  isInspected && "scale-125 ring-4 ring-primary/20",
                  activeEvidence && isMatch && "scale-115",
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

const shortPoetNames: Record<string, string> = {
  "lal-ded": "Lal Ded",
  "nund-rishi": "Nund Rishi",
  "habba-khatoon": "Habba Khatoon",
  "rasul-mir": "Rasul Mir",
  mahjoor: "Mahjoor",
};

function getPoetShortName(person: Person): string {
  return shortPoetNames[person.id] ?? person.name.split(" (")[0];
}

export function PoetLineageStrip({
  people,
  activeId,
  onSelectPerson,
}: {
  people: Person[];
  activeId?: string;
  onSelectPerson: (id: string) => void;
}) {
  return (
    <div className="mt-5 overflow-x-auto pb-1">
      <div className="min-w-[33rem]">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold tabular-nums text-muted-foreground">
          <span>1320 → 1952</span>
          <span>Six centuries of Kashmiri verse</span>
        </div>

        <div
          role="group"
          aria-label="Poet lineage timeline from 1320 to 1952"
          className="relative grid grid-cols-5 gap-2"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[10%] top-1/2 h-px -translate-y-1/2 bg-border"
          />
          {people.map((person) => {
            const isActive = activeId === person.id;
            return (
              <button
                key={person.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectPerson(person.id)}
                className="group relative flex min-h-11 flex-col items-center justify-between gap-2 rounded-lg px-1 py-2 text-center transition-colors duration-150 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="tabular-nums text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                  {person.years}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative z-10 block size-2.5 rounded-full border transition-transform duration-150 group-hover:scale-125 motion-reduce:transform-none",
                    isActive
                      ? "scale-125 border-primary bg-primary ring-4 ring-primary/20"
                      : "border-primary/65 bg-background group-hover:border-primary group-hover:bg-primary",
                  )}
                />
                <span
                  className={cn(
                    "font-serif text-sm font-medium leading-tight transition-colors",
                    isActive ? "text-primary" : "text-foreground group-hover:text-primary",
                  )}
                >
                  {getPoetShortName(person)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
