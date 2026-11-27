import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface PageBreadcrumb {
  label: string;
  to?: "/" | "/history" | "/language" | "/people" | "/stats" | "/civic-guide" | "/learn-ai";
}

interface PageIntroProps {
  label: string;
  title: string;
  description: ReactNode;
  breadcrumbs?: PageBreadcrumb[];
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function PageIntro({
  label,
  title,
  description,
  breadcrumbs,
  aside,
  children,
  className,
}: PageIntroProps) {
  return (
    <header className={cn("mx-auto max-w-6xl px-4 pb-7 pt-11 sm:px-6 md:pb-9 md:pt-14", className)}>
      <div
        className={cn(
          aside ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12" : undefined,
        )}
      >
        <div className="flex max-w-3xl flex-col gap-4">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <nav aria-label="Breadcrumb" className="animate-editorial-in">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm font-semibold">
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return (
                    <li key={crumb.label} className="inline-flex items-center gap-1.5">
                      {index > 0 ? (
                        <ChevronRight
                          className="size-3.5 text-muted-foreground"
                          aria-hidden="true"
                        />
                      ) : null}
                      {crumb.to && !isLast ? (
                        <Link
                          to={crumb.to}
                          activeOptions={{ exact: true }}
                          className="rounded-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-primary" aria-current={isLast ? "page" : undefined}>
                          {crumb.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          ) : (
            <p className="animate-editorial-in text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {label}
            </p>
          )}
          <h1
            style={{ animationDelay: "55ms" }}
            className="animate-editorial-in text-balance font-serif text-4xl font-normal tracking-[-0.03em] text-foreground sm:text-5xl"
          >
            {title}
          </h1>
          <div
            style={{ animationDelay: "105ms" }}
            className="animate-editorial-in max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {description}
          </div>
          {children}
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
    </header>
  );
}

interface SectionHeadingProps {
  title: string;
  description?: ReactNode;
  id?: string;
  className?: string;
}

export function SectionHeading({ title, description, id, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-2", className)}>
      <h2 id={id} className="text-balance font-serif text-2xl text-foreground sm:text-3xl">
        {title}
      </h2>
      {description && (
        <div className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </div>
      )}
    </div>
  );
}
