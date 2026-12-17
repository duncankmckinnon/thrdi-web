import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SupportedPlatforms } from "@/components/landing/platforms";

describe("SupportedPlatforms", () => {
  it("renders all eight supported platforms and their add commands", () => {
    render(<SupportedPlatforms />);

    for (const heading of [
      "Claude Code",
      "OpenAI Codex",
      "Cursor",
      "GitHub Copilot",
      "Google Antigravity",
      "Grok Build",
      "OpenCode",
      "Pi",
    ]) {
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    }

    for (const cmd of [
      "thirdeye add --claude",
      "thirdeye add --codex",
      "thirdeye add --cursor",
      "thirdeye add --copilot",
      "thirdeye add --antigravity",
      "thirdeye add --grok",
      "thirdeye add --opencode",
      "thirdeye add --pi",
    ]) {
      expect(screen.getByText(cmd)).toBeInTheDocument();
    }
  });

  it("renders the three deployment mode blocks", () => {
    render(<SupportedPlatforms />);

    for (const mode of [
      "Local Workstations",
      "Headless & Persistent VMs",
      "Cloud Agents",
    ]) {
      expect(screen.getByRole("heading", { name: mode })).toBeInTheDocument();
    }
  });
});
