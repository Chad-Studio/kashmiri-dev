import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import "../styles.css";
import newsreaderFontUrl from "@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2?url";
import sourceSansFontUrl from "@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  const quickLinks = [
    { to: "/" as const, label: "Home" },
    { to: "/history" as const, label: "History" },
    { to: "/language" as const, label: "Language (Koshur)" },
    { to: "/stats" as const, label: "Valley Stats" },
    { to: "/civic-guide" as const, label: "Civic Guide" },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-7 text-center sm:p-8">
        <img
          src="/images/brand-mark-96.webp"
          width={56}
          height={56}
          alt=""
          aria-hidden="true"
          className="mx-auto size-14 object-contain"
        />
        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-primary">
          Error 404
        </p>
        <h1 className="mt-2 font-serif text-3xl text-foreground">Page not found</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Choose a section
          below to continue reading.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {quickLinks.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              className={
                index === 0
                  ? "inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  : "inline-flex min-h-10 items-center justify-center rounded-md border border-border bg-background px-3.5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-primary"
              }
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Kashmiri.dev | Learn Kashmir's history, language, and AI",
      },
      {
        name: "twitter:description",
        content:
          "A simple, calm place to learn about Kashmir: its history, the Kashmiri language, and how to learn with AI. Made for readers in the valley.",
      },
      {
        property: "og:image",
        content: "https://www.kashmiri.dev/images/brand-social.png",
      },
      {
        name: "twitter:image",
        content: "https://www.kashmiri.dev/images/brand-social.png",
      },
    ],
    links: [
      ...[newsreaderFontUrl, sourceSansFontUrl].map((href) => ({
        rel: "preload",
        href,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
      {
        rel: "icon",
        href: "/favicon.ico",
        type: "image/x-icon",
        sizes: "16x16 32x32 48x48 64x64 96x96 128x128 256x256",
      },
      {
        rel: "icon",
        href: "/images/brand-icon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Kashmiri.dev",
          url: "https://www.kashmiri.dev",
          description:
            "A simple, calm place to learn about Kashmir: history, language, people, and how to learn with AI.",
          inLanguage: "en",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "Kashmiri.dev",
          url: "https://www.kashmiri.dev",
          description:
            "Free educational website about Kashmir: history, language, and learning with AI.",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const themeInitScript = `
  (() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      const isDark = savedTheme === "dark" ||
        (savedTheme !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.style.colorScheme = isDark ? "dark" : "light";
      const themeColor = isDark ? "#240d06" : "#bf3700";
      document.querySelectorAll('meta[name="theme-color"]').forEach((el) => {
        el.setAttribute("content", themeColor);
      });
    } catch {}
  })();
`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#bf3700" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#240d06" media="(prefers-color-scheme: dark)" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <SpeedInsights />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </>
  );
}
