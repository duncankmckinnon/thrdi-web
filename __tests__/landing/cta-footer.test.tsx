import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CtaFooter } from "@/components/landing/cta-footer";
import { commandText } from "../helpers";

describe("CtaFooter", () => {
  it("offers Logfire, OpenTelemetry, cloud tracing, and the local UI", () => {
    render(<CtaFooter />);

    expect(screen.getByRole("heading", { name: "Sync to Logfire" })).toBeInTheDocument();
    expect(screen.getByText(commandText("thirdeye logfire enable"))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Set up OpenTelemetry" })).toHaveAttribute("href", "/docs/otel");
    expect(screen.getByRole("heading", { name: "Use any OTel backend" })).toBeInTheDocument();
    expect(screen.getByText(commandText("thirdeye otel enable --endpoint URL"))).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Trace Cloud Agents" })).toBeInTheDocument();
    expect(screen.queryByText(/workbench/i)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Open Thirdeye UI" })).toBeInTheDocument();
    expect(screen.getByText(commandText("thirdeye ui"))).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Preview of the thirdeye sessions list page" })
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Try thirdeye" })).not.toBeInTheDocument();
  });
});
