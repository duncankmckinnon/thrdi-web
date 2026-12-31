import Link from "next/link";

interface Lane {
  id: string;
  title: string;
  how: string;
  items: string[];
  command: string;
  href: string;
  isNew?: boolean;
}

const sources: Lane[] = [
  {
    id: "local",
    title: "Agents on your machine",
    how: "Hooks, plugins, and transcripts, attached once per agent.",
    items: [
      "Claude Code",
      "Codex",
      "Cursor",
      "Copilot",
      "Antigravity",
      "Grok Build",
      "OpenCode",
      "Pi",
    ],
    command: "thirdeye setup",
    href: "/docs/tracing",
  },
  {
    id: "cloud",
    title: "Cloud Agents",
    how: "Hooks inside the VM, a watcher on your machine, or both.",
    items: ["Cursor", "Grok Build", "Copilot Coding Agent"],
    command: "thirdeye cloud add",
    href: "/docs/cloud-and-headless",
  },
  {
    id: "receiver",
    title: "Any other agent",
    how: "A local receiver turns OpenTelemetry GenAI spans into ordinary sessions.",
    items: ["Any SDK", "Any framework", "Any provider"],
    command: "thirdeye receiver start",
    href: "/docs/otel-receiver",
    isNew: true,
  },
];

const destinations: Lane[] = [
  {
    id: "explore",
    title: "Your terminal and browser",
    how: "Search, tag, evaluate, and add up cost without leaving your machine.",
    items: ["CLI", "Web UI", "Evals", "Agent skills"],
    command: "thirdeye ui",
    href: "/docs/ui",
  },
  {
    id: "logfire",
    title: "Pydantic Logfire",
    how: "Live nested traces. Sign in from your browser, with no keys to paste.",
    items: ["Live spans", "Dashboards", "MCP"],
    command: "thirdeye logfire enable",
    href: "/docs/logfire",
  },
  {
    id: "otel",
    title: "Any OpenTelemetry backend",
    how: "Several endpoints at once, each with its own agents and content level.",
    items: ["Collector", "Databricks", "Langfuse", "Honeycomb"],
    command: "thirdeye otel enable",
    href: "/docs/otel",
  },
];

/*
 * The three lanes on each side are equal-height rows, so their centres sit at
 * 1/6, 1/2 and 5/6 of the column. The connector is stretched to that height and
 * its paths run between those points and the middle, where the store sits.
 */
const LANE_Y = [50, 150, 250];
const HUB_Y = 150;

function connectorPath(direction: "in" | "out", laneY: number) {
  return direction === "in"
    ? `M0,${laneY} C55,${laneY} 45,${HUB_Y} 100,${HUB_Y}`
    : `M0,${HUB_Y} C55,${HUB_Y} 45,${laneY} 100,${laneY}`;
}

function Connector({ direction }: { direction: "in" | "out" }) {
  return (
    <div aria-hidden="true" className="relative h-12 lg:h-auto">
      {/* Side by side: three curves between the lanes and the store */}
      <svg
        className="absolute inset-0 hidden h-full w-full lg:block"
        viewBox="0 0 100 300"
        preserveAspectRatio="none"
        fill="none"
      >
        {LANE_Y.map((laneY) => {
          const d = connectorPath(direction, laneY);
          return (
            <g key={laneY}>
              <path d={d} className="trace-flow-rail" />
              <path d={d} className="trace-flow-pulse" />
            </g>
          );
        })}
      </svg>
      {/* Stacked: one line down the middle */}
      <svg
        className="mx-auto h-full lg:hidden"
        width="8"
        viewBox="0 0 8 48"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M4,0 V48" className="trace-flow-rail" />
        <path d="M4,0 V48" className="trace-flow-pulse" />
      </svg>
    </div>
  );
}

function LaneCard({ lane }: { lane: Lane }) {
  return (
    <li className="lg:py-2">
      <Link
        href={lane.href}
        className="group flex h-full flex-col justify-center rounded-xl border border-brand-border bg-brand-bg-primary/70 p-4 transition-colors hover:border-brand-accent-primary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-secondary sm:p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <h4 className="text-base font-semibold text-brand-text-primary">
            {lane.title}
          </h4>
          {lane.isNew && (
            <span className="shrink-0 whitespace-nowrap rounded-full border border-brand-accent-primary/30 bg-brand-accent-primary/10 px-2.5 py-0.5 text-xs font-semibold text-brand-accent-tertiary">
              New
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-brand-text-secondary">
          {lane.how}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {lane.items.map((item) => (
            <li
              key={item}
              className="whitespace-nowrap rounded-md border border-brand-border/80 bg-brand-bg-secondary px-2 py-0.5 text-xs text-brand-text-primary"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-xs text-brand-accent-tertiary">
          <span className="text-brand-text-muted">$ </span>
          {lane.command}
        </p>
      </Link>
    </li>
  );
}

function LaneColumn({ label, lanes }: { label: string; lanes: Lane[] }) {
  return (
    <div className="flex min-w-0 flex-col">
      <h3 className="mb-3 text-sm font-medium text-brand-text-muted lg:mb-1">
        {label}
      </h3>
      <ul className="grid flex-1 gap-3 lg:grid-rows-3 lg:gap-0">
        {lanes.map((lane) => (
          <LaneCard key={lane.id} lane={lane} />
        ))}
      </ul>
    </div>
  );
}

function Store() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      {/* Spacer the height of the column labels, so the rings line up with the middle lane */}
      <div aria-hidden="true" className="hidden h-6 lg:block" />
      <div className="relative flex h-40 w-40 items-center justify-center">
        <span aria-hidden="true" className="trace-flow-ring absolute inset-0 rounded-full border border-brand-accent-primary/30" />
        <span aria-hidden="true" className="absolute inset-3 rounded-full border border-brand-accent-primary/40 bg-brand-accent-primary/5" />
        <span aria-hidden="true" className="absolute inset-7 rounded-full border border-brand-accent-secondary/60 bg-brand-bg-primary shadow-[0_0_40px_-4px_rgba(34,211,238,0.45)]" />
        <span className="relative font-mono text-sm font-semibold text-brand-accent-tertiary">
          ~/.thirdeye
        </span>
      </div>
      {/* Taken out of the flow on wide screens so the rings stay centred on the connectors */}
      <div className="relative w-full">
        <p className="mt-3 text-sm font-semibold text-brand-text-primary lg:absolute lg:inset-x-0 lg:top-0">
          One local store
          <span className="mt-1 block text-xs font-normal leading-relaxed text-brand-text-secondary">
            Append-only, on your machine, and the source of truth.
          </span>
        </p>
      </div>
    </div>
  );
}

export function TraceFlow() {
  return (
    <div id="how-traces-flow" className="scroll-mt-14 px-6 pb-16 sm:pb-24 lg:px-8">
      <style>{`
        .trace-flow-rail {
          stroke: #24555f;
          stroke-width: 1.5;
          vector-effect: non-scaling-stroke;
        }
        .trace-flow-pulse {
          stroke: #22d3ee;
          stroke-width: 3;
          stroke-linecap: round;
          stroke-dasharray: 1 23;
          vector-effect: non-scaling-stroke;
          animation: traceFlowPulse 1.6s linear infinite;
        }
        .trace-flow-ring { animation: traceFlowRing 3.2s ease-in-out infinite; }
        @keyframes traceFlowPulse { to { stroke-dashoffset: -24; } }
        @keyframes traceFlowRing {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.06); opacity: 0.35; }
        }
        @media (prefers-reduced-motion: reduce) {
          .trace-flow-pulse, .trace-flow-ring { animation: none; }
        }
      `}</style>
      <div className="mx-auto max-w-6xl xl:max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold sm:text-3xl text-balance">
            Capture from anywhere, use it everywhere
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-text-secondary text-pretty">
            Local hooks, cloud watchers, and an OpenTelemetry receiver all write to one store on your machine. Read it there, or export it live to the tools you already use.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_4.5rem_11rem_4.5rem_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_7rem_12rem_7rem_minmax(0,1fr)]">
          <LaneColumn label="Ways in" lanes={sources} />
          <div className="flex flex-col">
            <div aria-hidden="true" className="hidden h-6 lg:block" />
            <div className="flex-1 lg:grid"><Connector direction="in" /></div>
          </div>
          <Store />
          <div className="flex flex-col">
            <div aria-hidden="true" className="hidden h-6 lg:block" />
            <div className="flex-1 lg:grid"><Connector direction="out" /></div>
          </div>
          <LaneColumn label="Ways out" lanes={destinations} />
        </div>
      </div>
    </div>
  );
}
