import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HowItWorks } from "@/components/landing/how-it-works";
import { commandText } from "../helpers";

describe("HowItWorks", () => {
  it("uses the interactive setup command to wire up thirdeye", () => {
    render(<HowItWorks />);

    expect(screen.getByRole("heading", { name: "Wire it up" })).toBeInTheDocument();
    expect(screen.getByText(commandText("thirdeye setup"))).toBeInTheDocument();
  });

  it("frames session history as a way to improve the workflow", () => {
    render(<HowItWorks />);

    expect(
      screen.getByRole("heading", { name: "Understand & improve your workflow" })
    ).toBeInTheDocument();
  });
});
