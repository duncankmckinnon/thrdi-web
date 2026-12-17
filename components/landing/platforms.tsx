import Link from "next/link";
import { CopyButton } from "@/components/shared/copy-button";
import { TrackedLink } from "@/components/shared/tracked-link";

type PlatformId =
  | "claude"
  | "codex"
  | "cursor"
  | "copilot"
  | "antigravity"
  | "grok"
  | "opencode"
  | "pi";

interface PlatformCard {
  id: PlatformId;
  name: string;
  surfaces: string;
  description: string;
  command: string;
  href: string;
  linkLabel: string;
  isNew?: boolean;
}

const platformCards: PlatformCard[] = [
  {
    id: "claude",
    name: "Claude Code",
    surfaces: "CLI · IDE · App",
    description:
      "Full lifecycle hooks, live mid-turn spans, permission decision linkage, error status on failed tools, and nested subagents.",
    command: "thirdeye add --claude",
    href: "/docs/claude",
    linkLabel: "Claude Code guide",
  },
  {
    id: "codex",
    name: "OpenAI Codex",
    surfaces: "CLI · IDE · App",
    description:
      "Combines notify and hooks.json with rollout JSONL reconstruction, nested code-mode tool calls, and subagent deduplication.",
    command: "thirdeye add --codex",
    href: "/docs/codex",
    linkLabel: "Codex guide",
  },
  {
    id: "cursor",
    name: "Cursor",
    surfaces: "CLI · IDE · App · Cloud",
    description:
      "Local IDE & CLI hooks with Task subagent trees, plus Cloud Agent project hooks, REST/SSE sync, and Team/Enterprise Admin billing.",
    command: "thirdeye add --cursor",
    href: "/docs/cursor",
    linkLabel: "Cursor guide",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    surfaces: "CLI · IDE · Cloud",
    description:
      "Copilot CLI, VS Code Copilot Chat, and the Copilot Coding Agent, with a background watcher and native nano-AI-unit accounting.",
    command: "thirdeye add --copilot",
    href: "/docs/copilot",
    linkLabel: "Copilot guide",
  },
  {
    id: "antigravity",
    name: "Google Antigravity",
    surfaces: "CLI · IDE · App",
    description:
      "Native plugin with full transcript recovery, live mid-turn spans, invoke_subagent/swarm trees, and reasoning-effort pricing.",
    command: "thirdeye add --antigravity",
    href: "/docs/antigravity",
    linkLabel: "Antigravity guide",
  },
  {
    id: "grok",
    name: "Grok Build",
    surfaces: "CLI · IDE · App · Cloud",
    description:
      "13 passive hooks, exact costUsdTicks USD pricing, multi-provider attribution, persistent bot VMs, and Cloud Agent watchers.",
    command: "thirdeye add --grok",
    href: "/docs/grok",
    linkLabel: "Grok Build guide",
  },
  {
    id: "opencode",
    name: "OpenCode",
    surfaces: "CLI · IDE · App",
    description:
      "One plugin for OpenCode 1 and 2, with subagent sessions, recorded costs, and an import for the sessions you already have.",
    command: "thirdeye add --opencode",
    href: "/docs/opencode",
    linkLabel: "OpenCode guide",
    isNew: true,
  },
  {
    id: "pi",
    name: "Pi",
    surfaces: "CLI",
    description:
      "A small extension that follows forks and branches, keeps the costs Pi calculates, and can import earlier sessions.",
    command: "thirdeye add --pi",
    href: "/docs/pi",
    linkLabel: "Pi guide",
    isNew: true,
  },
];

const deploymentModes = [
  {
    title: "Local Workstations",
    detail:
      "macOS, Linux, and Windows. Hooks write to ~/.thirdeye/ with detached background export so tool calls never block.",
  },
  {
    title: "Headless & Persistent VMs",
    detail:
      "Set a Logfire token or an OpenTelemetry endpoint, plus THIRDEYE_OTEL_SYNC=1, for unattended bot VMs and CI runners.",
  },
  {
    title: "Cloud Agents",
    detail:
      "Commit project hooks for Grok Build, Cursor, or the Copilot Coding Agent, or follow Grok and Cursor runs with a background watcher.",
  },
];

export function SupportedPlatforms() {
  return (
    <section id="platforms" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl xl:max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl text-balance">
            One trace model across every agent surface
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-text-secondary text-pretty">
            Attach each platform once. Query, tag, evaluate, and export every session through one shared CLI, browser UI, and OpenTelemetry schema.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {platformCards.map((platform) => (
            <div
              key={platform.name}
              className="flex flex-col justify-between rounded-xl border border-brand-bg-tertiary bg-brand-bg-secondary p-6 transition-colors hover:border-brand-accent-primary/40 xl:p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="whitespace-nowrap text-lg font-semibold text-brand-text-primary">
                      {platform.name}
                    </h3>
                    <p className="mt-0.5 whitespace-nowrap font-mono text-xs text-brand-text-muted">
                      {platform.surfaces}
                    </p>
                  </div>
                  {platform.isNew && (
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-brand-accent-primary/30 bg-brand-accent-primary/10 px-2.5 py-0.5 text-xs font-semibold text-brand-accent-tertiary">
                      New
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-brand-text-secondary">
                  {platform.description}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-brand-bg-tertiary bg-brand-bg-primary px-3 py-2 font-mono text-xs xl:gap-1 xl:px-2 xl:text-[11px]">
                  <span className="truncate text-brand-text-primary">
                    <span className="text-brand-text-muted">$ </span>
                    {platform.command}
                  </span>
                  <CopyButton
                    text={platform.command}
                    trackName="install_command_copied"
                    trackProps={{
                      platform: platform.id,
                      source: "platform_card",
                    }}
                    className="shrink-0 text-brand-text-muted hover:text-brand-text-primary transition-colors"
                  />
                </div>
                <TrackedLink
                  href={platform.href}
                  eventName="platform_guide_clicked"
                  eventProps={{
                    platform: platform.id,
                    source: "platform_card",
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand-accent-secondary hover:text-brand-accent-tertiary transition-colors"
                >
                  {platform.linkLabel}
                  <span aria-hidden="true">-&gt;</span>
                </TrackedLink>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-brand-bg-tertiary bg-brand-bg-primary/70 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-brand-text-primary">
                Built for local, headless, and cloud
              </h3>
              <p className="mt-1 text-sm text-brand-text-secondary">
                Choose in-VM hooks, OS-supervised background sync, or zero-config local capture.
              </p>
            </div>
            <Link
              href="/docs/cloud-and-headless"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-brand-accent-secondary/40 px-4 py-2 text-xs font-semibold text-brand-accent-tertiary transition-colors hover:border-brand-accent-secondary hover:bg-brand-accent-secondary/10"
            >
              Cloud &amp; Headless Guide
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {deploymentModes.map((mode) => (
              <div
                key={mode.title}
                className="rounded-xl border border-brand-bg-tertiary/80 bg-brand-bg-secondary/60 p-4"
              >
                <h4 className="whitespace-nowrap text-sm font-semibold text-brand-text-primary">
                  {mode.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-text-secondary">
                  {mode.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
