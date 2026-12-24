import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ExportAndCloud } from "@/components/landing/export-and-cloud";
import { commandText } from "../helpers";

describe("ExportAndCloud", () => {
  it("shows the export options and links to both guides", () => {
    render(<ExportAndCloud />);

    expect(screen.getByRole("heading", { name: "Send your traces anywhere" })).toBeInTheDocument();
    expect(screen.getByText("Any OpenTelemetry backend")).toBeInTheDocument();
    expect(screen.getByText("Full content or metadata only")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "OpenTelemetry guide" })).toHaveAttribute("href", "/docs/otel");
    expect(screen.getByRole("link", { name: "Logfire guide" })).toHaveAttribute("href", "/docs/logfire");
  });

  it("shows how to trace cloud agents", () => {
    render(<ExportAndCloud />);

    expect(screen.getByRole("heading", { name: "Trace agents in the cloud" })).toBeInTheDocument();
    for (const cmd of [
      "thirdeye grok cloud init --with-environment",
      "thirdeye copilot cloud init --with-workflow",
      "thirdeye grok cloud enable",
    ]) {
      expect(screen.getByText(commandText(cmd))).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "Cloud & headless guide" })).toHaveAttribute("href", "/docs/cloud-and-headless");
  });
});
