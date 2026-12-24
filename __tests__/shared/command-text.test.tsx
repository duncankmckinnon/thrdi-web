import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CommandText } from "@/components/shared/command-text";

describe("CommandText", () => {
  it("keeps the command text unchanged so it can be selected and copied", () => {
    const command = 'thirdeye search "auth refactor" --tag review';
    const { container } = render(
      <pre>
        <CommandText text={command} />
      </pre>,
    );

    expect(container.querySelector("pre")?.textContent).toBe(command);
  });

  it("renders each argument as its own unbreakable word", () => {
    const { container } = render(
      <span>
        <CommandText text="thirdeye otel enable --endpoint URL" />
      </span>,
    );

    const words = Array.from(container.querySelectorAll(".inline-block")).map(
      (word) => word.textContent,
    );
    expect(words).toEqual(["thirdeye", "otel", "enable", "--endpoint", "URL"]);
  });

  it("preserves line breaks and indentation in a multi-line command", () => {
    const command = "thirdeye otel enable --name team \\\n    --content metadata";
    const { container } = render(
      <pre>
        <CommandText text={command} />
      </pre>,
    );

    expect(container.querySelector("pre")?.textContent).toBe(command);
    expect(
      Array.from(container.querySelectorAll(".inline-block")).map((word) => word.textContent),
    ).not.toContain("");
  });
});
