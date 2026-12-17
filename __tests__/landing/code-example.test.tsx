import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockTrack } = vi.hoisted(() => ({
  mockTrack: vi.fn(),
}));

vi.mock("@vercel/analytics", () => ({
  track: mockTrack,
}));

import { CodeExample } from "@/components/landing/code-example";

describe("CodeExample", () => {
  beforeEach(() => {
    mockTrack.mockClear();
  });

  it("shows all eight platforms on the default Inspect & Evaluate tab", () => {
    render(<CodeExample />);

    expect(
      screen.getByRole("tab", { name: "Inspect & Evaluate" }),
    ).toHaveAttribute("aria-selected", "true");

    for (const platform of [
      "claude",
      "codex",
      "cursor",
      "copilot",
      "antigravity",
      "grok",
      "opencode",
      "pi",
    ]) {
      expect(screen.getAllByText(platform).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("switches to Live Logfire Traces and Cloud Agents & VMs tabs and tracks selection", async () => {
    const user = userEvent.setup();
    render(<CodeExample />);

    const logfireTab = screen.getByRole("tab", { name: "Live Logfire Traces" });
    await user.click(logfireTab);

    expect(logfireTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Nested OpenTelemetry turn tree/)).toBeInTheDocument();
    expect(mockTrack).toHaveBeenCalledWith("workflow_tab_selected", {
      tab: "logfire",
    });

    const cloudTab = screen.getByRole("tab", { name: "Cloud Agents & VMs" });
    await user.click(cloudTab);

    expect(cloudTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText("thirdeye grok cloud init --with-environment"),
    ).toBeInTheDocument();
    expect(mockTrack).toHaveBeenCalledWith("workflow_tab_selected", {
      tab: "cloud",
    });
  });
});
