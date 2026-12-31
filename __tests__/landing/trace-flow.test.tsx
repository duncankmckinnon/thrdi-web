import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TraceFlow } from "@/components/landing/trace-flow";

describe("TraceFlow", () => {
  it("shows every way in, the local store, and every way out", () => {
    render(<TraceFlow />);

    const lanes: [string, string, string][] = [
      ["Agents on your machine", "thirdeye setup", "/docs/tracing"],
      ["Cloud Agents", "thirdeye cloud add", "/docs/cloud-and-headless"],
      ["Any other agent", "thirdeye receiver start", "/docs/otel-receiver"],
      ["Your terminal and browser", "thirdeye ui", "/docs/ui"],
      ["Pydantic Logfire", "thirdeye logfire enable", "/docs/logfire"],
      ["Any OpenTelemetry backend", "thirdeye otel enable", "/docs/otel"],
    ];

    for (const [title, command, href] of lanes) {
      const link = screen.getByRole("heading", { name: title }).closest("a");
      expect(link).toHaveAttribute("href", href);
      expect(within(link as HTMLElement).getByText(command)).toBeInTheDocument();
    }

    expect(screen.getByText("~/.thirdeye")).toBeInTheDocument();
  });

  it("names all eight local agents", () => {
    render(<TraceFlow />);

    const local = screen.getByRole("heading", { name: "Agents on your machine" }).closest("a") as HTMLElement;
    for (const agent of ["Claude Code", "Codex", "Cursor", "Copilot", "Antigravity", "Grok Build", "OpenCode", "Pi"]) {
      expect(within(local).getByText(agent)).toBeInTheDocument();
    }
  });
});
