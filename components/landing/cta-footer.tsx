import Link from "next/link";
import { UIPreview } from "@/components/docs/ui-preview";
import { CommandText } from "@/components/shared/command-text";
import { ScaleToFit } from "@/components/shared/scale-to-fit";

function Command({ children }: { children: string }) {
  return (
    <div className="mt-6 flex max-w-full gap-2 rounded-lg border border-brand-border bg-brand-bg-primary px-4 py-2.5 text-left font-mono text-[13px] sm:overflow-x-auto sm:text-sm lg:text-xs">
      <span className="shrink-0 text-brand-text-muted">$</span>
      <span className="min-w-0 text-brand-text-primary sm:whitespace-nowrap">
        <CommandText text={children} />
      </span>
    </div>
  );
}

export function CtaFooter() {
  return (
    <section className="relative overflow-hidden px-6 py-16 sm:py-24 lg:px-8">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-bg-primary via-brand-bg-secondary to-brand-bg-primary" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3 xl:max-w-7xl">
        {/* Card 1 — Logfire */}
        <div className="flex flex-col items-center rounded-2xl border border-brand-border bg-brand-bg-secondary p-6 text-center sm:p-8">
          <h3 className="text-2xl font-bold text-brand-text-primary">
            Sync to Logfire
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-text-secondary text-pretty">
            Sign in from the browser to stream live traces as your agents work, then ask questions about them with Logfire MCP.
          </p>
          <Command>thirdeye logfire enable</Command>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/docs/logfire"
              className="whitespace-nowrap rounded-lg bg-gradient-to-r from-brand-accent-primary to-brand-accent-secondary px-6 py-3 text-sm font-semibold text-brand-bg-primary shadow-lg shadow-brand-accent-primary/25 transition-all hover:shadow-brand-accent-primary/40 hover:brightness-110"
            >
              Set up Logfire
            </Link>
            <Link
              href="/docs/logfire-mcp"
              className="whitespace-nowrap rounded-lg border border-brand-border px-4 py-3 text-sm font-medium text-brand-text-secondary transition-colors hover:border-brand-accent-primary/40 hover:text-brand-text-primary"
            >
              Logfire MCP
            </Link>
          </div>
        </div>

        {/* Card 2 — OpenTelemetry */}
        <div className="flex flex-col items-center rounded-2xl border border-brand-border bg-brand-bg-secondary p-6 text-center sm:p-8">
          <h3 className="text-2xl font-bold text-brand-text-primary">
            Use any OTel backend
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-text-secondary text-pretty">
            Send the same traces to an OpenTelemetry Collector or any OTLP/HTTP endpoint, and choose which agents and how much content each one gets.
          </p>
          <Command>thirdeye otel enable --endpoint URL</Command>
          <Link
            href="/docs/otel"
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-brand-accent-secondary/40 px-6 py-3 text-sm font-semibold text-brand-accent-tertiary transition-colors hover:bg-brand-accent-secondary/10 hover:border-brand-accent-secondary"
          >
            Set up OpenTelemetry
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

        {/* Card 3 — Cloud Agents */}
        <div className="flex flex-col items-center rounded-2xl border border-brand-border bg-brand-bg-secondary p-6 text-center sm:p-8">
          <h3 className="text-2xl font-bold text-brand-text-primary">
            Trace Cloud Agents
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-text-secondary text-pretty">
            Follow Grok Build and Cursor cloud runs from your machine, or add hooks to a repository to trace them from inside the VM.
          </p>
          <Command>thirdeye grok cloud enable</Command>
          <Link
            href="/docs/cloud-and-headless"
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-brand-accent-secondary/40 px-6 py-3 text-sm font-semibold text-brand-accent-tertiary transition-colors hover:bg-brand-accent-secondary/10 hover:border-brand-accent-secondary"
          >
            Set up cloud tracing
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

        {/* Card 4 — Open the UI */}
        <div className="flex flex-col items-center overflow-hidden rounded-2xl border border-brand-border bg-brand-bg-secondary p-6 text-center sm:p-8 lg:col-span-3">
          <h3 className="text-2xl font-bold text-brand-text-primary">
            Open Thirdeye UI
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-text-secondary">
            Explore sessions from every agent, stream live SSE trees, dispatch batch evals, inspect usage charts, and manage settings locally.
          </p>
          <Command>thirdeye ui</Command>
          <ScaleToFit minWidth={760} className="mt-6 w-full rounded-xl [&>div>div]:!m-0">
            <UIPreview />
          </ScaleToFit>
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
