"use client";

import { track } from "@vercel/analytics";

export type AnalyticsProperties = Record<string, string | number | boolean>;

export function trackEvent(
  name: string,
  properties?: AnalyticsProperties,
): void {
  try {
    track(name, properties);
  } catch {
    // Ignore client tracking errors (e.g. blocked scripts or non-browser tests).
  }
}
