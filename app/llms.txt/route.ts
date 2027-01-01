import { getAllDocs } from "@/lib/docs";
import { measure, recordMetric } from "@/lib/observability";

const BASE_URL = "https://thrdi.com";

export async function GET() {
  const startedAt = performance.now();
  let outcome: "success" | "error" = "error";

  try {
    const content = await measure("llms_txt.generate", {}, async () => {
      const docs = getAllDocs();

      const docLinks = docs
        .map((doc) => `- [${doc.title}](${BASE_URL}/docs/${doc.slug}): ${doc.description}`)
        .join("\n");

      return `# thirdeye

> Local-first observability CLI for Claude Code, Codex, Cursor, Copilot, Antigravity, Grok Build, OpenCode, Pi, and any agent that emits OpenTelemetry — from workstations to headless VMs and Cloud Agents, with live export to Pydantic Logfire or any OpenTelemetry backend.

thirdeye (\`thrdi\` on PyPI, \`thirdeye\` on Homebrew) captures Claude Code, Codex, Cursor (local IDE/CLI and Cloud Agents), Copilot (CLI, VS Code, and Coding Agent), Antigravity (CLI, IDE, and app), Grok Build (CLI, IDE, app, persistent bot VMs, and Cloud Agents), OpenCode 1 and 2, and Pi into a unified, searchable history stored at \`~/.thirdeye/\`. Local storage is the default. The browser UI, Pydantic Logfire export, and OpenTelemetry export ship with every installation — no optional extras to install.

In addition to local workstation hooks, thirdeye supports headless Linux VMs (\`THIRDEYE_LOGFIRE_TOKEN\` + \`THIRDEYE_OTEL_SYNC=1\`), fail-open Cloud Agent in-VM project hooks (\`.grok/hooks/\` and \`.cursor/hooks.json\` with \`uv\` bootstrapping), and an OS-managed background watcher (\`launchd\`, \`systemd --user\`, or Windows Task Scheduler) for REST/SSE Cloud sync and Team/Enterprise Admin billing reconciliation. \`thirdeye copilot\` adds VS Code Copilot Chat capture, repository hooks for the Copilot Coding Agent, and its own background watcher. \`thirdeye opencode sync\` and \`thirdeye pi sync\` import sessions from before thirdeye was installed.

\`thirdeye otel\` sends sessions to one or more OTLP/HTTP endpoints, with or without Logfire, each with its own headers, agents, and content level (\`full\` or \`metadata\`). \`thirdeye receiver start\` runs a local OTLP/HTTP receiver, so any agent that emits OpenTelemetry GenAI spans (\`invoke_agent\`, \`chat\`, \`execute_tool\`), on any provider, SDK, or framework, becomes an ordinary session in the same store.

Export mirrors completed turns as OpenTelemetry traces (\`session\` -> \`invoke_agent\` -> \`chat\` -> \`tool\`, plus \`permission_request\`, \`reasoning\`, and nested subagent subtrees) and streams live mid-turn spans with deterministic IDs. Per-turn token usage and costs (\`genai-prices\` with Antigravity reasoning-effort separation, exact Grok \`costUsdTicks / 1e10\`, costs recorded by OpenCode and Pi, Cursor Admin billing, and Copilot native units) are captured alongside \`gen_ai.aggregated_usage\` rollups. Persistent \`thirdeye capture-env\` forwards \`WB_*\` workbench context into tags and \`wb.*\` span attributes, \`thirdeye eval\` dispatches read-only LLM-as-judge rubrics, and \`thirdeye agent\` runs interactive read-only (or \`--fix\`) investigations against captured sessions.

## Documentation

${docLinks}

## Key Resources

- [GitHub Repository](https://github.com/duncankmckinnon/thirdeye)
- [PyPI Package](https://pypi.org/project/thrdi/)
- [Homebrew Tap](https://github.com/duncankmckinnon/homebrew-tap)
- [Skills Download](${BASE_URL}/downloads/thirdeye-skills.zip)
- [Sibling Project: workbench](https://wbcli.com) — multi-agent orchestrator
`;
    });

    outcome = "success";
    return new Response(content, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } finally {
    recordMetric("llms_txt.requests", 1, { outcome });
    recordMetric("llms_txt.duration_ms", performance.now() - startedAt, {
      outcome,
    });
  }
}
