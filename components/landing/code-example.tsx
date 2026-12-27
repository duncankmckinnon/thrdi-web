"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

type ExampleTab = "inspect" | "logfire" | "cloud";

const TABS: { id: ExampleTab; label: string }[] = [
  { id: "inspect", label: "Inspect & Evaluate" },
  { id: "logfire", label: "Live Logfire Traces" },
  { id: "cloud", label: "Cloud Agents & VMs" },
];

export function CodeExample() {
  const [activeTab, setActiveTab] = useState<ExampleTab>("inspect");

  return (
    <section className="px-6 lg:px-8">
      <div className="mx-auto max-w-6xl xl:max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl text-balance">
            From raw hook events to structured insight
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-brand-text-secondary sm:text-base text-pretty">
            Query local event logs, evaluate turns with rubrics, inspect nested OpenTelemetry trees in Logfire, or stream Cloud Agent runs.
          </p>

          <div
            role="tablist"
            aria-label="Workflow examples"
            className="mt-8 flex flex-col gap-1 rounded-2xl border border-brand-border bg-brand-bg-primary p-1 font-mono text-xs sm:inline-flex sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:rounded-full"
          >
            {TABS.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    trackEvent("workflow_tab_selected", { tab: tab.id });
                  }}
                  className={`whitespace-nowrap rounded-xl px-4 py-2.5 transition-colors sm:rounded-full sm:py-1.5 ${
                    selected
                      ? "bg-brand-accent-primary/15 text-brand-accent-tertiary"
                      : "text-brand-text-muted hover:text-brand-text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === "inspect" && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-2">
            {/* Left panel — Search and inspect */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-brand-border bg-brand-bg-secondary">
              <div className="flex items-center border-b border-brand-border px-4 py-3">
                <span className="whitespace-nowrap rounded bg-brand-bg-tertiary px-2 py-1 text-xs text-brand-text-secondary">
                  Search &amp; inspect across every platform
                </span>
              </div>
              <div className="overflow-x-auto whitespace-nowrap p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
                <div>
                  <span className="text-brand-text-muted">$</span>{" "}
                  <span className="text-brand-text-primary">thirdeye search</span>{" "}
                  <span className="text-brand-accent-tertiary">&quot;OAuth bug&quot;</span>{" "}
                  <span className="text-brand-text-primary">--tag review</span>
                </div>
                <div className="mt-2 whitespace-normal text-brand-text-secondary">
                  <span className="text-brand-text-primary">9</span> result(s) —{" "}
                  <span className="text-brand-accent-secondary">claude</span>{" "}
                  <span className="text-brand-text-muted">(2)</span>,{" "}
                  <span className="text-brand-accent-secondary">codex</span>{" "}
                  <span className="text-brand-text-muted">(1)</span>,{" "}
                  <span className="text-brand-accent-secondary">cursor</span>{" "}
                  <span className="text-brand-text-muted">(1)</span>,{" "}
                  <span className="text-brand-accent-secondary">copilot</span>{" "}
                  <span className="text-brand-text-muted">(1)</span>,{" "}
                  <span className="text-brand-accent-secondary">antigravity</span>{" "}
                  <span className="text-brand-text-muted">(1)</span>,{" "}
                  <span className="text-brand-accent-secondary">grok</span>{" "}
                  <span className="text-brand-text-muted">(1)</span>,{" "}
                  <span className="text-brand-accent-secondary">opencode</span>{" "}
                  <span className="text-brand-text-muted">(1)</span>,{" "}
                  <span className="text-brand-accent-secondary">pi</span>{" "}
                  <span className="text-brand-text-muted">(1)</span>
                </div>

                <div className="mt-5">
                  <span className="text-brand-text-muted">$</span>{" "}
                  <span className="text-brand-text-primary">thirdeye events sess_3f9e2a</span>
                </div>
                <div className="mt-2 space-y-0.5">
                  <div>
                    <span className="text-brand-text-muted">[seq 12]</span>{" "}
                    <span className="text-brand-accent-secondary">tool_use</span>
                    {"   "}
                    <span className="text-brand-text-primary">Edit</span>
                    {"              "}
                    <span className="text-brand-text-muted">auth/oauth.py</span>
                  </div>
                  <div>
                    <span className="text-brand-text-muted">[seq 13]</span>{" "}
                    <span className="text-brand-accent-secondary">tool_result</span>{" "}
                    <span className="text-green-400">ok</span>
                  </div>
                  <div>
                    <span className="text-brand-text-muted">[seq 14]</span>{" "}
                    <span className="text-brand-accent-secondary">message</span>
                    {"    "}
                    <span className="text-brand-text-primary">user</span>
                    {"              "}
                    <span className="text-brand-accent-tertiary">&quot;still failing on refresh&quot;</span>
                  </div>
                  <div>
                    <span className="text-brand-text-muted">[seq 31]</span>{" "}
                    <span className="text-brand-accent-secondary">tool_use</span>
                    {"   "}
                    <span className="text-brand-text-primary">Bash</span>
                    {"              "}
                    <span className="text-brand-text-muted">pytest tests/test_oauth.py</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right panel — Evaluate & agent CLI */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-brand-border bg-brand-bg-secondary">
              <div className="flex items-center border-b border-brand-border px-4 py-3">
                <span className="whitespace-nowrap rounded bg-brand-bg-tertiary px-2 py-1 text-xs text-brand-text-secondary">
                  Evaluate &amp; investigate
                </span>
              </div>
              <div className="overflow-x-auto whitespace-nowrap p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
                <div>
                  <span className="text-brand-text-muted">$</span>{" "}
                  <span className="text-brand-text-primary">thirdeye eval run sess_3f9e2a \</span>
                </div>
                <div className="text-brand-text-primary">
                  {"    "}--agent claude --using token-efficiency
                </div>

                <div className="mt-3 text-brand-text-secondary">
                  -&gt; dispatching <span className="text-brand-accent-secondary">claude</span> in read-only mode...
                </div>
                <div className="mt-1 text-green-400">
                  completed in <span className="text-brand-text-primary">41s</span>
                </div>

                <div className="mt-4">
                  <span className="font-semibold text-brand-accent-primary">VERDICT:</span>{" "}
                  <span className="text-yellow-400">warn</span>
                </div>
                <div className="mt-1 text-brand-text-muted">
                  {"  "}
                  <span className="text-brand-text-primary">seq 12</span>{"  "}
                  redundant Edit before reading file
                </div>
                <div className="text-brand-text-muted">
                  {"  "}
                  <span className="text-brand-text-primary">seq 31</span>{"  "}
                  test rerun could have been targeted
                </div>

                <div className="mt-5 border-t border-brand-border pt-4">
                  <span className="text-brand-text-muted">$</span>{" "}
                  <span className="text-brand-text-primary">thirdeye agent</span>{" "}
                  <span className="text-brand-accent-tertiary">&quot;audit tool failures this week&quot;</span>{" "}
                  <span className="text-brand-text-primary">--stream</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "logfire" && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-2">
            {/* Left panel — Live OTel span tree */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-brand-border bg-brand-bg-secondary">
              <div className="flex items-center border-b border-brand-border px-4 py-3">
                <span className="whitespace-nowrap rounded bg-brand-bg-tertiary px-2 py-1 text-xs text-brand-text-secondary">
                  Nested OpenTelemetry turn tree
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-brand-text-secondary sm:p-6">
                <code>{`session  (trace_id=9e81c4..., service=antigravity)
└─ invoke_agent  antigravity[gemini-3.1-pro]
   │  thirdeye.reasoning_effort = "high"
   │  gen_ai.aggregated_usage.input_tokens = 48210
   ├─ chat gemini-3.1-pro   operation.cost = $0.0412
   │  ├─ tool: run_command  [ERROR exit_code=1]
   │  └─ tool: invoke_subagent
   │     └─ invoke_agent  subagent[gemini-3.1-pro]
   │        └─ chat gemini-3.1-pro
   │           └─ tool: read_file  (ok)
   └─ reasoning  (live mid-turn span)`}</code>
              </pre>
            </div>

            {/* Right panel — Logfire SQL */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-brand-border bg-brand-bg-secondary">
              <div className="flex items-center border-b border-brand-border px-4 py-3">
                <span className="whitespace-nowrap rounded bg-brand-bg-tertiary px-2 py-1 text-xs text-brand-text-secondary">
                  Logfire MCP SQL across every platform
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-brand-text-secondary sm:p-6">
                <code>{`SELECT
  service_name,
  count(*) FILTER (WHERE span_name = 'invoke_agent') AS turns,
  sum((attributes->>'operation.cost')::float)
    FILTER (WHERE span_name LIKE 'chat %') AS usd_cost
FROM records
WHERE service_name IN (
  'claude', 'codex', 'cursor', 'copilot',
  'antigravity', 'grok', 'opencode', 'pi'
)
GROUP BY service_name
ORDER BY usd_cost DESC
LIMIT 10;`}</code>
              </pre>
            </div>
          </div>
        )}

        {activeTab === "cloud" && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-2">
            {/* Left panel — In-VM project hooks */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-brand-border bg-brand-bg-secondary">
              <div className="flex items-center border-b border-brand-border px-4 py-3">
                <span className="whitespace-nowrap rounded bg-brand-bg-tertiary px-2 py-1 text-xs text-brand-text-secondary">
                  Repository hooks and watcher, one command
                </span>
              </div>
              <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-brand-text-secondary sm:p-6">
                <div>
                  <span className="text-brand-text-muted">$</span>{" "}
                  <span className="text-brand-text-primary">
                    thirdeye cloud add --grok --cursor
                  </span>
                </div>
                <div className="mt-3 space-y-1 text-brand-text-muted">
                  <div>Grok Build hooks</div>
                  <div>&nbsp;&nbsp;Wrote .grok/hooks/thirdeye.json</div>
                  <div>Cursor hooks</div>
                  <div>&nbsp;&nbsp;Wrote .cursor/hooks.json</div>
                  <div>&nbsp;&nbsp;Wrote .cursor/environment.json</div>
                  <div>Cursor and Grok Build watcher</div>
                  <div>&nbsp;&nbsp;Watcher started (launchd)</div>
                </div>
                <div className="mt-4 text-brand-accent-secondary">
                  # Cloud Runtime Secrets:
                </div>
                <div className="mt-1 text-brand-text-primary">
                  THIRDEYE_LOGFIRE_TOKEN=...
                  <br />
                  THIRDEYE_OTEL_SYNC=1
                  <br />
                  THIRDEYE_GROK_CLOUD=1
                </div>
              </div>
            </div>

            {/* Right panel — OS background watcher */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-brand-border bg-brand-bg-secondary">
              <div className="flex items-center border-b border-brand-border px-4 py-3">
                <span className="whitespace-nowrap rounded bg-brand-bg-tertiary px-2 py-1 text-xs text-brand-text-secondary">
                  Check and pull from your machine
                </span>
              </div>
              <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-brand-text-secondary sm:p-6">
                <div>
                  <span className="text-brand-text-muted">$</span>{" "}
                  <span className="text-brand-text-primary">thirdeye cloud sync --grok</span>
                </div>
                <div className="mt-1 text-green-400">
                  2 agents, 5 runs: 3 synced, 1 skipped, 1 active, 0 errored
                </div>

                <div className="mt-4">
                  <span className="text-brand-text-muted">$</span>{" "}
                  <span className="text-brand-text-primary">thirdeye cloud status --grok</span>
                </div>
                <div className="mt-2 space-y-1 text-brand-text-muted">
                  <div>Grok Build</div>
                  <div>&nbsp;&nbsp;hooks : installed in /repo</div>
                  <div>&nbsp;&nbsp;watcher : running (launchd)</div>
                  <div>&nbsp;&nbsp;credential : Cloud API key saved</div>
                  <div>&nbsp;&nbsp;sessions : 24</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
