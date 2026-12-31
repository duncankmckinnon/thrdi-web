import Link from "next/link";
import Image from "next/image";
import { InstallCommand } from "@/components/landing/install-command";
import { GitHubStars } from "@/components/landing/github-stars";
import { TrackedDownloadLink, TrackedLink } from "@/components/shared/tracked-link";

const platforms = [
  { id: "claude", name: "Claude Code", href: "/docs/claude" },
  { id: "codex", name: "Codex", href: "/docs/codex" },
  { id: "cursor", name: "Cursor + Cloud", href: "/docs/cursor" },
  { id: "copilot", name: "Copilot", href: "/docs/copilot" },
  { id: "antigravity", name: "Antigravity", href: "/docs/antigravity" },
  { id: "grok", name: "Grok Build", href: "/docs/grok" },
  { id: "opencode", name: "OpenCode", href: "/docs/opencode", isNew: true },
  { id: "pi", name: "Pi", href: "/docs/pi", isNew: true },
  { id: "otlp", name: "Any agent via OpenTelemetry", href: "/docs/otel-receiver", isNew: true },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-14 sm:pb-20 sm:pt-32 lg:px-8">
      <style>{`
        @keyframes heroLineIn {
          from { opacity: 0; transform: translateY(20px); filter: blur(8px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .hero-line-1 { animation: heroLineIn 0.6s ease-out 0.1s both; }
        .hero-line-2 { animation: heroLineIn 0.6s ease-out 0.5s both; }
        .hero-line-3 { animation: heroLineIn 0.6s ease-out 0.9s both; }
        .hero-fade { animation: heroLineIn 0.6s ease-out 1.3s both; }
      `}</style>
      {/* Background gradient & ambient glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-bg-primary via-brand-bg-primary to-brand-bg-secondary" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-brand-accent-primary/10 blur-3xl"
      />

      <div className="mx-auto max-w-5xl text-center">
        {/* Sized from the viewport below lg so each line of the tagline stays on one line. */}
        <h1 className="text-[clamp(1.25rem,6.5vw,3.75rem)] font-bold tracking-tight lg:text-7xl">
          <span className="hero-line-1 block pb-1 sm:pb-2 bg-gradient-to-r from-brand-accent-primary to-brand-accent-secondary bg-clip-text text-transparent">
            Trace all your agents
          </span>
          <span className="hero-line-2 block py-1 sm:py-2">
            Use all your traces
          </span>
          <span className="hero-line-3 block pt-1 pb-4 sm:pt-2 bg-gradient-to-r from-brand-accent-secondary to-brand-accent-tertiary bg-clip-text text-transparent">
            Improve all your workflows
          </span>
        </h1>

        <div className="hero-fade mt-6 sm:mt-10">
          <Image
            src="/thrdi-logo-1.png"
            alt="thirdeye logo"
            width={1402}
            height={1122}
            className="mx-auto h-auto w-full max-w-[17rem] sm:max-w-sm"
            priority
          />
        </div>

        {/* Platform pill strip */}
        <div className="hero-fade mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-8">
          {platforms.map((platform) => (
            <TrackedLink
              key={platform.name}
              href={platform.href}
              eventName="platform_guide_clicked"
              eventProps={{ platform: platform.id, source: "hero_pill" }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-border bg-brand-bg-secondary/80 px-3.5 py-1 text-xs font-medium text-brand-text-secondary transition-colors hover:border-brand-accent-primary/50 hover:text-brand-text-primary"
            >
              <span>{platform.name}</span>
              {platform.isNew && (
                <span className="rounded-full bg-brand-accent-primary/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-accent-tertiary">
                  New
                </span>
              )}
            </TrackedLink>
          ))}
        </div>

        {/* Install command */}
        <div className="mt-8 flex items-center justify-center sm:mt-10">
          <InstallCommand size="lg" />
        </div>

        {/* CTA buttons */}
        <div className="hero-fade mx-auto mt-6 flex max-w-xs flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
          <Link
            href="/docs/getting-started"
            className="whitespace-nowrap rounded-lg bg-gradient-to-r from-brand-accent-primary to-brand-accent-secondary px-6 py-3 text-center text-sm font-semibold text-brand-bg-primary shadow-lg shadow-brand-accent-primary/25 transition-all hover:shadow-brand-accent-primary/40 hover:brightness-110"
          >
            Get Started
          </Link>
          <Link
            href="https://github.com/duncankmckinnon/thirdeye"
            className="whitespace-nowrap rounded-lg border border-brand-border px-6 py-3 text-center text-sm font-semibold text-brand-text-primary transition-colors hover:bg-brand-bg-secondary"
          >
            View on GitHub
          </Link>
          <TrackedDownloadLink
            href="/downloads/thirdeye-skills.zip"
            eventName="skills_zip_downloaded"
            eventProps={{ source: "hero" }}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-brand-accent-secondary/40 px-6 py-3 text-sm font-semibold text-brand-accent-tertiary transition-colors hover:bg-brand-accent-secondary/10 hover:border-brand-accent-secondary"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Skills
          </TrackedDownloadLink>
        </div>

        {/* GitHub stars counter — only renders when ≥ 25 stars */}
        <div className="mt-6 flex justify-center">
          <GitHubStars />
        </div>
      </div>
    </section>
  );
}
