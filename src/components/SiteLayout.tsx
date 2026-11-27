import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";

import { PirPanjalHorizon } from "@/components/KashmirMotifs";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const LazySiteSearch = lazy(() =>
  import("@/components/SiteSearch").then((m) => ({ default: m.SiteSearch })),
);

export const brandMarkSrcSet = "/images/brand-mark-48.webp 48w, /images/brand-mark-96.webp 96w";

const navItems = [
  { to: "/history", label: "History" },
  { to: "/language", label: "Language" },
  { to: "/people", label: "People" },
  { to: "/stats", label: "Stats" },
  { to: "/civic-guide", label: "Civic Guide" },
  { to: "/learn-ai", label: "Learn with AI" },
  { to: "/watch-listen", label: "Watch & Listen" },
] as const;

const footerNavItems = [...navItems, { to: "/about", label: "About" }] as const;

const mobileNavGroups = [
  { label: "Explore", items: navItems.slice(0, 4) },
  { label: "Practical & Media", items: navItems.slice(4) },
] as const;

export function SiteLayout({
  children,
  showHorizon = false,
}: {
  children: ReactNode;
  showHorizon?: boolean;
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      {showHorizon ? (
        <Reveal className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
          <PirPanjalHorizon />
        </Reveal>
      ) : null}
      <SiteFooter showHorizon={showHorizon} />
    </div>
  );
}

function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchLoaded, setSearchLoaded] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const openSearch = () => {
    setSearchLoaded(true);
    setSearchOpen(true);
  };

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (searchOpen) {
          setSearchOpen(false);
        } else {
          setSearchLoaded(true);
          setSearchOpen(true);
        }
        return;
      }

      if (
        event.key === "/" &&
        !isEditing &&
        !searchOpen &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault();
        setSearchLoaded(true);
        setSearchOpen(true);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const toggleTheme = () => {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDark);
    document.documentElement.style.colorScheme = nextIsDark ? "dark" : "light";
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    const themeColor = nextIsDark ? "#240d06" : "#bf3700";
    document.querySelectorAll('meta[name="theme-color"]').forEach((el) => {
      el.setAttribute("content", themeColor);
    });
    setIsDark(nextIsDark);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-chrome-border bg-chrome/95 text-chrome-foreground backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          className="group flex min-h-11 shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome-accent focus-visible:ring-offset-2 focus-visible:ring-offset-chrome"
          onClick={() => setDrawerOpen(false)}
        >
          <img
            src="/images/brand-mark-48.webp"
            srcSet={brandMarkSrcSet}
            sizes="40px"
            width={40}
            height={40}
            decoding="async"
            alt=""
            aria-hidden="true"
            className="size-10 shrink-0 object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
          />
          <span className="font-serif text-xl font-semibold tracking-tight text-chrome-foreground">
            Kashmiri<span className="text-chrome-accent">.dev</span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative inline-flex items-center whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-semibold text-chrome-muted transition-[color,transform] duration-150 ease-[var(--ease-out-quint)] hover:text-chrome-foreground active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome-accent aria-[current=page]:text-chrome-accent aria-[current=page]:after:scale-x-100 xl:px-3 after:pointer-events-none after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-[2px] after:origin-center after:scale-x-0 after:bg-chrome-accent after:transition-transform after:duration-200 after:ease-[var(--ease-out-quint)] motion-reduce:after:transition-none xl:after:inset-x-3"
              activeProps={{
                "aria-current": "page",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            onClick={openSearch}
            title="Search reading room (⌘K or /)"
            aria-label="Search reading room (Ctrl+K or /)"
            className="h-10 gap-2 px-2.5 text-chrome-muted hover:bg-chrome-surface hover:text-chrome-foreground focus-visible:ring-chrome-accent xl:border xl:border-chrome-border xl:bg-chrome-surface xl:px-3"
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="hidden text-xs font-semibold xl:inline">Search</span>
            <kbd className="hidden rounded border border-chrome-border bg-chrome px-1.5 py-0.5 font-mono text-[11px] font-medium text-chrome-muted xl:inline">
              ⌘K
            </kbd>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className="text-chrome-muted hover:bg-chrome-surface hover:text-chrome-foreground focus-visible:ring-chrome-accent"
          >
            {isDark ? (
              <Sun key="sun" className="ui-icon-pop" aria-hidden="true" />
            ) : (
              <Moon key="moon" className="ui-icon-pop" aria-hidden="true" />
            )}
          </Button>

          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="text-chrome-muted hover:bg-chrome-surface hover:text-chrome-foreground focus-visible:ring-chrome-accent lg:hidden"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-5 overflow-y-auto px-5 py-6">
              <SheetHeader className="border-b border-border pb-4 text-left">
                <SheetTitle className="flex items-center gap-2 font-serif text-xl font-semibold">
                  <img
                    src="/images/brand-mark-48.webp"
                    width={32}
                    height={32}
                    alt=""
                    aria-hidden="true"
                    className="size-8 shrink-0 object-contain"
                  />
                  <span>
                    Kashmiri<span className="text-primary">.dev</span>
                  </span>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate sections of the Kashmiri.dev reading room.
                </SheetDescription>
              </SheetHeader>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openSearch();
                }}
                className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-semibold text-muted-foreground transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out-quint)] hover:border-primary/50 hover:text-foreground active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="size-4 text-primary" aria-hidden="true" />
                  Search reading room…
                </span>
              </button>

              <nav aria-label="Mobile navigation" className="flex flex-1 flex-col gap-5">
                {mobileNavGroups.map((group) => (
                  <div key={group.label} className="flex flex-col gap-1.5">
                    <p className="px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {group.label}
                    </p>
                    <ul className="flex flex-col gap-1">
                      {group.items.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            onClick={() => setDrawerOpen(false)}
                            className="flex min-h-11 items-center rounded-md px-3 py-2.5 text-base font-semibold text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-out-quint)] hover:bg-accent hover:text-primary active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            activeProps={{
                              className: "bg-accent text-primary",
                              "aria-current": "page",
                            }}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="flex flex-col gap-1.5 border-t border-border pt-4">
                  <p className="px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    About
                  </p>
                  <ul className="flex flex-col gap-1">
                    <li>
                      <Link
                        to="/language/numbers"
                        onClick={() => setDrawerOpen(false)}
                        className="flex min-h-11 items-center rounded-md px-3 py-2 text-sm font-semibold text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-out-quint)] hover:bg-accent hover:text-primary active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        activeProps={{
                          className: "bg-accent text-primary",
                          "aria-current": "page",
                        }}
                      >
                        Counting 1 to 50
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/about"
                        onClick={() => setDrawerOpen(false)}
                        className="flex min-h-11 items-center rounded-md px-3 py-2 text-sm font-semibold text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-out-quint)] hover:bg-accent hover:text-primary active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        activeProps={{
                          className: "bg-accent text-primary",
                          "aria-current": "page",
                        }}
                      >
                        About &amp; Methodology
                      </Link>
                    </li>
                  </ul>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {searchLoaded ? (
        <Suspense fallback={null}>
          <LazySiteSearch open={searchOpen} onOpenChange={setSearchOpen} />
        </Suspense>
      ) : null}
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-chrome-accent will-change-transform"
      />
    </header>
  );
}

function SiteFooter({ showHorizon }: { showHorizon: boolean }) {
  return (
    <footer
      className={
        showHorizon
          ? "mt-4 border-t border-chrome-border bg-chrome text-chrome-foreground"
          : "mt-10 border-t border-chrome-border bg-chrome text-chrome-foreground"
      }
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome-accent"
          >
            <img
              src="/images/brand-mark-48.webp"
              width={24}
              height={24}
              decoding="async"
              alt=""
              aria-hidden="true"
              className="size-6 shrink-0 object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
            />
            <span className="font-serif text-base font-semibold tracking-tight text-chrome-foreground">
              Kashmiri<span className="text-chrome-accent">.dev</span>
            </span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-chrome-muted"
          >
            {footerNavItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex min-h-8 items-center rounded-sm transition-[color,transform] duration-150 ease-[var(--ease-out-quint)] hover:text-chrome-accent active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome-accent"
                activeProps={{
                  className: "font-semibold text-chrome-accent",
                  "aria-current": "page",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-chrome-border/80 pt-4 text-xs text-chrome-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kashmiri.dev · Free to read, no ads or tracking.</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="mailto:hello@kashmiri.dev"
              className="font-medium text-chrome-foreground underline-offset-4 transition-colors duration-150 hover:text-chrome-accent hover:underline"
            >
              hello@kashmiri.dev
            </a>
            <span aria-hidden="true" className="text-chrome-border">
              ·
            </span>
            <span>
              <kbd className="rounded border border-chrome-border bg-chrome-surface px-1 py-0.5 font-mono text-[11px] font-medium text-chrome-foreground">
                ⌘K
              </kbd>{" "}
              to search
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
