import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export type ReadingTrailPath =
  | "/"
  | "/history"
  | "/language"
  | "/language/numbers"
  | "/people"
  | "/stats"
  | "/civic-guide"
  | "/learn-ai"
  | "/watch-listen"
  | "/about";

export interface ReadingTrailItem {
  to: ReadingTrailPath;
  title: string;
  description: string;
}

export function ReadingTrail({ items }: { items: ReadingTrailItem[] }) {
  return (
    <aside aria-label="Continue reading" className="mx-auto max-w-6xl px-4 pb-4 pt-6 sm:px-6">
      <div className="flex flex-col gap-4 border-t border-border pt-6 lg:flex-row lg:items-center lg:gap-10">
        <h2 className="shrink-0 font-sans text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Continue reading
        </h2>
        <ul className="grid flex-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.to} className="min-w-0">
              <Link
                to={item.to}
                className="group -mx-2 flex min-h-11 items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors duration-150 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="min-w-0">
                  <span className="block font-serif text-lg font-medium leading-snug text-foreground transition-colors duration-150 group-hover:text-primary">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block truncate text-sm text-muted-foreground">
                    {item.description}
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
