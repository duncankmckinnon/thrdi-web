import Link from "next/link";
import { UIPreview } from "@/components/docs/ui-preview";

function Command({ children }: { children: string }) {
  return (
    <div className="mt-6 max-w-full overflow-x-auto rounded-lg border border-brand-bg-tertiary bg-brand-bg-primary px-4 py-2.5 text-left font-mono text-sm">
      <span className="text-brand-text-muted">$ </span>
      <span className="whitespace-nowrap text-brand-text-primary">{children}</span>
    </div>
  );
}

export function CtaFooter() {
  return (
    <section className="relative overflow-hidden px-6 py-24 lg:px-8">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-bg-primary via-brand-bg-secondary to-brand-bg-primary" />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 xl:max-w-6xl">
        {/* Card 1 — Export */}
        <div className="flex flex-col items-center rounded-2xl border border-brand-bg-tertiary bg-brand-bg-secondary p-8 text-center">
          <h3 className="text-2xl font-bold text-brand-text-primary">
            Export your traces
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-text-secondary text-pretty">
            Sign in to Logfire from the browser and query your sessions over MCP, or send them to any OpenTelemetry endpoint with thirdeye otel.
          </p>
          <Command>thirdeye logfire enable</Command>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/docs/logfire"
              className="whitespace-nowrap rounded-lg bg-gradient-to-r from-brand-accent-primary to-brand-accent-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-accent-primary/25 transition-all hover:shadow-brand-accent-primary/40 hover:brightness-110"
            >
              Set up Logfire
            </Link>
            <Link
              href="/docs/logfire-mcp"
              className="whitespace-nowrap rounded-lg border border-brand-bg-tertiary px-4 py-3 text-sm font-medium text-brand-text-secondary transition-colors hover:border-brand-accent-primary/40 hover:text-brand-text-primary"
            >
              Logfire MCP
            </Link>
            <Link
              href="/docs/otel"
              className="whitespace-nowrap rounded-lg border border-brand-bg-tertiary px-4 py-3 text-sm font-medium text-brand-text-secondary transition-colors hover:border-brand-accent-primary/40 hover:text-brand-text-primary"
            >
              OpenTelemetry
            </Link>
          </div>
        </div>

        {/* Card 2 — Pair with workbench */}
        <div className="flex flex-col items-center rounded-2xl border border-brand-bg-tertiary bg-brand-bg-secondary p-8 text-center">
          <h3 className="text-2xl font-bold text-brand-text-primary">
            Pair with workbench
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-text-secondary text-pretty">
            Dispatch parallel agents across platforms and persist WB_* metadata as local tags and wb.* span attributes.
          </p>
          <Command>thirdeye capture-env set &apos;WB_*&apos;</Command>
          <Link
            href="/docs/workbench"
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-brand-accent-secondary/40 px-6 py-3 text-sm font-semibold text-brand-accent-tertiary transition-colors hover:bg-brand-accent-secondary/10 hover:border-brand-accent-secondary"
          >
            Set up the integration
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>

        {/* Card 3 — Open the UI */}
        <div className="flex flex-col items-center overflow-hidden rounded-2xl border border-brand-bg-tertiary bg-brand-bg-secondary p-8 text-center md:col-span-2">
          <h3 className="text-2xl font-bold text-brand-text-primary">
            Open Thirdeye UI
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-text-secondary">
            Explore sessions from every agent, stream live SSE trees, dispatch batch evals, inspect usage charts, and manage settings locally.
          </p>
          <Command>thirdeye ui</Command>
          <div className="mt-6 w-full overflow-x-auto rounded-xl [&>div]:!m-0 [&>div]:min-w-[760px]">
            <UIPreview />
          </div>
          <Link
            href="/docs/ui"
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-brand-accent-secondary/40 px-6 py-3 text-sm font-semibold text-brand-accent-tertiary transition-colors hover:border-brand-accent-secondary hover:bg-brand-accent-secondary/10"
          >
            Explore the UI
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
