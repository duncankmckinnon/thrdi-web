import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockTrack } = vi.hoisted(() => ({
  mockTrack: vi.fn(),
}));

vi.mock("@vercel/analytics", () => ({
  track: mockTrack,
}));

import { InstallCommand } from "@/components/landing/install-command";
import { commandText } from "../helpers";

const BREW = "brew install duncankmckinnon/tap/thirdeye";
const UV = "uv tool install thrdi";
const PIPX = "pipx install thrdi";
const PIP = "pip install thrdi";

describe("InstallCommand", () => {
  beforeEach(() => {
    mockTrack.mockClear();
  });

  it("offers brew, uv, pipx, and pip", () => {
    render(<InstallCommand />);
    expect(screen.getAllByRole("tab").map((t) => t.textContent)).toEqual([
      "brew",
      "uv",
      "pipx",
      "pip",
    ]);
  });

  it("defaults to the brew command", () => {
    render(<InstallCommand />);
    expect(screen.getByText(commandText(BREW))).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "brew" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
  });

  it("swaps the command and tracks selection when another method is clicked", async () => {
    const user = userEvent.setup();
    render(<InstallCommand />);

    await user.click(screen.getByRole("tab", { name: "uv" }));
    expect(screen.getByText(commandText(UV))).toBeInTheDocument();
    expect(screen.queryByText(commandText(BREW))).not.toBeInTheDocument();
    expect(mockTrack).toHaveBeenCalledWith("install_method_selected", {
      method: "uv",
    });

    await user.click(screen.getByRole("tab", { name: "pipx" }));
    expect(screen.getByText(commandText(PIPX))).toBeInTheDocument();
    expect(screen.queryByText(commandText(UV))).not.toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "pip" }));
    expect(screen.getByText(commandText(PIP))).toBeInTheDocument();
    expect(screen.queryByText(commandText(PIPX))).not.toBeInTheDocument();
  });

  it("moves aria-selected to the active tab", async () => {
    const user = userEvent.setup();
    render(<InstallCommand />);

    await user.click(screen.getByRole("tab", { name: "uv" }));

    expect(screen.getByRole("tab", { name: "uv" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByRole("tab", { name: "brew" })).toHaveAttribute(
      "aria-selected",
      "false"
    );
  });

  it("copies the currently selected command and tracks copy event", async () => {
    const user = userEvent.setup();
    render(<InstallCommand />);

    await user.click(screen.getByRole("tab", { name: "pip" }));
    await user.click(screen.getByLabelText("Copy to clipboard"));

    await expect(navigator.clipboard.readText()).resolves.toBe(PIP);
    expect(mockTrack).toHaveBeenCalledWith("install_command_copied", {
      method: "pip",
      source: "install_command",
    });
  });

  it("applies the requested size to the command box", () => {
    const { container } = render(<InstallCommand size="lg" />);
    expect(container.querySelector('[data-size="lg"]')).toHaveClass("sm:text-xl");
  });
});
