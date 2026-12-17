import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CtaFooter } from "@/components/landing/cta-footer";

describe("CtaFooter", () => {
  it("offers export, Workbench, and the local UI", () => {
    render(<CtaFooter />);

    expect(screen.getByRole("heading", { name: "Export your traces" })).toBeInTheDocument();
    expect(screen.getByText("thirdeye logfire enable")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "OpenTelemetry" })).toHaveAttribute("href", "/docs/otel");
    expect(screen.getByRole("heading", { name: "Pair with workbench" })).toBeInTheDocument();
    expect(screen.getByText("thirdeye capture-env set 'WB_*'")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Open Thirdeye UI" })).toBeInTheDocument();
    expect(screen.getByText("thirdeye ui")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Preview of the thirdeye sessions list page" })
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Try thirdeye" })).not.toBeInTheDocument();
  });
});
