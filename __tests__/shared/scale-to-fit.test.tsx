import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ScaleToFit } from "@/components/shared/scale-to-fit";

// jsdom has no layout, so give the wrapper a width and its content a height.
function stubLayout({ available, contentHeight }: { available: number; contentHeight: number }) {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(available);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(contentHeight);
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ScaleToFit", () => {
  it("shrinks content that is wider than the space available", () => {
    stubLayout({ available: 380, contentHeight: 600 });
    render(
      <ScaleToFit minWidth={760}>
        <div>preview</div>
      </ScaleToFit>,
    );

    const inner = screen.getByText("preview").parentElement!;
    const outer = inner.parentElement!;
    expect(outer).toHaveAttribute("data-scaled", "true");
    expect(outer).toHaveStyle({ height: "300px" });
    expect(inner).toHaveStyle({ width: "760px", transform: "scale(0.5)" });
  });

  it("leaves content alone when there is room for it", () => {
    stubLayout({ available: 1100, contentHeight: 600 });
    render(
      <ScaleToFit minWidth={760}>
        <div>preview</div>
      </ScaleToFit>,
    );

    const inner = screen.getByText("preview").parentElement!;
    expect(inner.parentElement).toHaveAttribute("data-scaled", "false");
    expect(inner.style.transform).toBe("");
    expect(inner).toHaveStyle({ minWidth: "760px" });
  });
});
