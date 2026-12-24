import type { ReactNode } from "react";

const features: { icon: ReactNode; title: string; description: ReactNode }[] = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0Z" />
        <path d="M12 3v18" />
        <path d="M3 12h18" />
      </svg>
    ),
    title: "Local-first append-only store",
    description: (
      <>
        Sessions persist to{" "}
        <code className="rounded bg-brand-bg-tertiary px-1 py-0.5 font-mono text-xs text-brand-accent-tertiary">
          ~/.thirdeye/
        </code>{" "}
        on macOS, Linux, and Windows. No account or remote service required.
      </>
    ),
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 17V7" />
        <path d="M4 12h5" />
        <path d="M9 8v8" />
        <path d="M9 12h5" />
        <path d="M14 9v6" />
        <path d="M14 12h6" />
      </svg>
    ),
    title: "Logfire or any OTel backend",
    description:
      "Stream nested traces to Pydantic Logfire, an OpenTelemetry Collector, or several endpoints at once, each with its own agents and content level.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </svg>
    ),
    title: "Exact cost & token accounting",
    description:
      "Per-call JSONL + SQLite index with genai-prices effort separation, Grok, OpenCode, and Pi recorded costs, Cursor Admin billing, and Copilot native units.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
    title: "Cloud Agents & headless VMs",
    description:
      "Fail-open POSIX shims, synchronous THIRDEYE_OTEL_SYNC=1 flushes for ephemeral containers, and OS-managed REST/SSE background watchers.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    title: "Evals & thirdeye agent",
    description:
      "Customizable LLM-as-judge rubrics via claude or codex, seq-anchored findings, batch runs, and interactive trace audits.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" x2="7.01" y1="7" y2="7" />
      </svg>
    ),
    title: "Search, tags & agent skills",
    description:
      "Cross-platform search, tags from your own environment variables, and five bundled skills symlinked into every agent harness.",
  },
];

export function Features() {
  return (
    <section className="px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl xl:max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl text-balance">
            Everything you need to see what your agents did
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 rounded-xl border border-brand-border bg-brand-bg-secondary p-5 transition-transform hover:-translate-y-1 sm:block sm:p-6"
            >
              <div className="inline-flex shrink-0 rounded-lg bg-brand-accent-primary/10 p-2.5 text-brand-accent-primary sm:mb-4 sm:p-3">
                {feature.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-brand-text-primary lg:whitespace-nowrap">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-text-secondary sm:mt-2">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
