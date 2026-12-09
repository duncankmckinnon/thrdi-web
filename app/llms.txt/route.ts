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

> Local-first observability CLI for Claude Code, Codex, Cursor, GitHub Copilot, Google Antigravity, and Grok Build — from workstations to headless VMs and Cloud Agents, with live export to Pydantic Logfire.

thirdeye (\`thrdi\` on PyPI, \`thirdeye\` on Homebrew) captures Claude Code, Codex, Cursor (local IDE/CLI and Cloud Agents), GitHub Copilot, Google Antigravity (App, IDE, and \`agy\` CLI), and Grok Build (\`grok\` CLI, persistent bot VMs, and Cloud Agents) into a unified, searchable history stored at \`~/.thirdeye/\`. Local storage is the default. The browser UI and Pydantic Logfire export ship with every installation — no optional extras to install.

In addition to local workstation hooks, thirdeye supports headless Linux VMs (\`THIRDEYE_LOGFIRE_TOKEN\` + \`THIRDEYE_OTEL_SYNC=1\`), fail-open Cloud Agent in-VM project hooks (\`.grok/hooks/\` and \`.cursor/hooks.json\` with \`uv\` bootstrapping), and an OS-managed background watcher (\`launchd\`, \`systemd --user\`, or Windows Task Scheduler) for REST/SSE Cloud sync and Team/Enterprise Admin billing reconciliation.

Logfire export mirrors completed turns as OpenTelemetry traces (\`session\` -> \`invoke_agent\` -> \`chat\` -> \`tool\`, plus \`permission_request\`, \`reasoning\`, and nested subagent subtrees) and streams live mid-turn spans with deterministic IDs. Per-turn token usage and costs (\`genai-prices\` with Antigravity reasoning-effort separation, exact Grok \`costUsdTicks / 1e10\`, Cursor Admin billing, and Copilot native units) are captured alongside \`gen_ai.aggregated_usage\` rollups. Persistent \`thirdeye capture-env\` forwards \`WB_*\` workbench context into tags and \`wb.*\` span attributes, \`thirdeye eval\` dispatches read-only LLM-as-judge rubrics, and \`thirdeye agent\` runs interactive read-only (or \`--fix\`) investigations against captured sessions.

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
