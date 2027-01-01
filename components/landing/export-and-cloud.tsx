import Link from "next/link";
import { CommandText } from "@/components/shared/command-text";

interface Panel {
  id: string;
  title: string;
  intro: string;
  options: { name: string; detail: string }[];
  codeTitle: string;
  code: { comment: string; command: string }[];
  links: { label: string; href: string }[];
}

const panels: Panel[] = [
  {
    id: "export",
    title: "Send your traces anywhere",
    intro:
      "Every session is stored on your machine. Export it live to the tools you already use, with one command.",
    options: [
      {
        name: "Pydantic Logfire",
        detail: "Sign in from your browser. No keys to paste.",
      },
      {
        name: "Any OpenTelemetry backend",
        detail: "Databricks, Langfuse, Honeycomb, a Collector, or any other service that accepts OTLP over HTTP.",
      },
      {
        name: "Several at once",
        detail: "Give each endpoint its own agents, headers, and attributes.",
      },
      {
        name: "Full content or metadata only",
        detail:
          "Share models, tokens, cost, and timing without prompts, replies, or tool data.",
      },
    ],
    codeTitle: "Two endpoints, two content levels",
    code: [
      {
        comment: "# Everything, to a Collector on this machine",
        command: "thirdeye otel enable --endpoint http://localhost:4318",
      },
      {
        comment: "# Metadata from Claude Code, to the team",
        command:
          "thirdeye otel enable --name team \\\n    --endpoint https://collector.example \\\n    --content metadata --platform claude",
      },
      {
        comment: "# Check that both accept spans",
        command: "thirdeye otel test",
      },
    ],
    links: [
      { label: "OpenTelemetry guide", href: "/docs/otel" },
      { label: "Setup examples", href: "/docs/otel-backends" },
      { label: "Logfire guide", href: "/docs/logfire" },
    ],
  },
  {
    id: "cloud",
    title: "Trace agents in the cloud",
    intro:
      "Cloud Agents run on machines that disappear when they finish. Capture them alongside your local sessions.",
    options: [
      {
        name: "Hooks in your repository",
        detail:
          "Trace Grok Build, Cursor, and the Copilot Coding Agent from inside the VM.",
      },
      {
        name: "Background watcher",
        detail:
          "Follow Grok Build and Cursor cloud runs from your own machine, with nothing to add to the repo.",
      },
      {
        name: "Headless VMs and CI",
        detail:
          "Run any CLI agent unattended and export with environment variables, no browser needed.",
      },
      {
        name: "Cloud billing",
        detail:
          "Add usage and cost from the Cursor Team and Enterprise Admin API.",
      },
    ],
    codeTitle: "One command, any platform",
    code: [
      {
        comment: "# Grok Build and Cursor Cloud Agents",
        command: "thirdeye cloud add --grok --cursor",
      },
      {
        comment: "# The Copilot Coding Agent",
        command: "thirdeye cloud add --copilot",
      },
      {
        comment: "# Or watch Grok Build and Cursor runs from here",
        command: "thirdeye cloud add --grok --no-hooks",
      },
    ],
    links: [
      { label: "Cloud & headless guide", href: "/docs/cloud-and-headless" },
      { label: "Copilot Coding Agent", href: "/docs/copilot#copilot-coding-agent" },
    ],
  },
  {
    id: "receive",
    title: "Bring any agent with OpenTelemetry",
    intro:
      "No integration needed. Point any agent that emits OpenTelemetry GenAI spans at a receiver on your machine, and it becomes a session like any other.",
    options: [
      {
        name: "Any SDK or framework",
        detail:
          "Whatever provider it is built on, as long as it exports OTLP over HTTP.",
      },
      {
        name: "Sessions like any other",
        detail:
          "In list, search, the browser UI, usage, and evals, next to your other agents.",
      },
      {
        name: "Reads the GenAI conventions",
        detail:
          "Agent spans become turns, model spans become model calls, and tool spans become tool calls.",
      },
      {
        name: "Exported onward",
        detail:
          "Received turns go to the same destinations as every other agent.",
      },
    ],
    codeTitle: "Start the receiver, then point an agent at it",
    code: [
      {
        comment: "# Run the receiver as a background service",
        command: "thirdeye receiver start",
      },
      {
        comment: "# Where the agent runs",
        command:
          "export OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4318\nexport OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf\nexport OTEL_SERVICE_NAME=release-bot",
      },
      {
        comment: "# Its sessions, next to the rest",
        command: "thirdeye list",
      },
    ],
    links: [
      { label: "Receiver guide", href: "/docs/otel-receiver" },
      { label: "GenAI span mapping", href: "/docs/otel-receiver#what-thirdeye-reads" },
    ],
  },
];

export function ExportAndCloud() {
  return (
    <section className="px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-16 sm:space-y-24 xl:max-w-7xl">
        {panels.map((panel, index) => (
          <div
            key={panel.id}
            id={panel.id}
            className="grid scroll-mt-24 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14"
          >
            <div className={`min-w-0 ${index % 2 ? "lg:order-2" : ""}`}>
              <h2 className="text-3xl font-bold sm:text-4xl text-balance">
                {panel.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-text-secondary text-pretty">
                {panel.intro}
              </p>
              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {panel.options.map((option) => (
                  <div
                    key={option.name}
                    className="border-l-2 border-brand-accent-primary/40 pl-4"
                  >
                    <dt className="text-sm font-semibold text-brand-text-primary">
                      {option.name}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-brand-text-secondary">
                      {option.detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                {panel.links.map((link, linkIndex) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${
                      linkIndex === 0
                        ? "bg-gradient-to-r from-brand-accent-primary to-brand-accent-secondary text-brand-bg-primary hover:brightness-110"
                        : "border border-brand-border text-brand-text-secondary hover:border-brand-accent-primary/40 hover:text-brand-text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="min-w-0 overflow-hidden rounded-xl border border-brand-border bg-brand-bg-secondary">
              <div className="border-b border-brand-border px-4 py-3 text-xs text-brand-text-secondary">
                {panel.codeTitle}
              </div>
              <div className="space-y-4 p-4 font-mono text-xs leading-relaxed sm:space-y-5 sm:overflow-x-auto sm:p-6 sm:text-[13px]">
                {panel.code.map((line) => (
                  <div key={line.command}>
                    <div className="text-brand-text-muted sm:whitespace-nowrap">
                      {line.comment}
                    </div>
                    <pre className="whitespace-pre-wrap text-brand-text-primary max-sm:-indent-[2ch] max-sm:pl-[2ch] sm:whitespace-pre">
                      <CommandText text={line.command} />
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
