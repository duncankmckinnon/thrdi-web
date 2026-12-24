"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

// The server has no layout to measure, so only run the layout effect in the browser.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Lays `children` out at no less than `minWidth` pixels and, when the space
 * available is narrower than that, shrinks the result to fit like an image.
 * Use it for fixed-width mock-ups that cannot reflow on a phone.
 */
export function ScaleToFit({
  minWidth,
  className = "",
  children,
}: {
  minWidth: number;
  className?: string;
  children: ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; height: number } | null>(null);

  useBrowserLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || typeof ResizeObserver === "undefined") return;

    const measure = () => {
      const available = outer.clientWidth;
      if (!available) return;
      const scale = Math.min(1, available / minWidth);
      const height = inner.offsetHeight * scale;
      setFit((previous) =>
        previous && previous.scale === scale && previous.height === height
          ? previous
          : { scale, height },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [minWidth]);

  const scaled = fit !== null && fit.scale < 1;

  return (
    <div
      ref={outerRef}
      data-scaled={scaled ? "true" : "false"}
      className={`overflow-hidden ${className}`}
      style={scaled ? { height: fit.height } : undefined}
    >
      <div
        ref={innerRef}
        style={{
          minWidth,
          ...(scaled
            ? {
                width: minWidth,
                transform: `scale(${fit.scale})`,
                transformOrigin: "top left",
              }
            : null),
        }}
      >
        {children}
      </div>
    </div>
  );
}
