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
      "thirdeye cloud add --grok --cursor",
      "thirdeye cloud add --copilot",
      "thirdeye cloud add --grok --no-hooks",
    ]) {
      expect(screen.getByText(commandText(cmd))).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "Cloud & headless guide" })).toHaveAttribute("href", "/docs/cloud-and-headless");
  });

  it("shows how to receive traces from any agent", () => {
    render(<ExportAndCloud />);

    expect(screen.getByRole("heading", { name: "Bring any agent with OpenTelemetry" })).toBeInTheDocument();
    expect(screen.getByText(commandText("thirdeye receiver start"))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Receiver guide" })).toHaveAttribute("href", "/docs/otel-receiver");
  });
});
