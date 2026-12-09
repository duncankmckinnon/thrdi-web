"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent, type AnalyticsProperties } from "@/lib/analytics";

export function TrackedLink({
  href,
  eventName,
  eventProps,
  className,
  children,
}: {
  href: string;
  eventName: string;
  eventProps?: AnalyticsProperties;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => trackEvent(eventName, eventProps)}
    >
      {children}
    </Link>
  );
}

export function TrackedDownloadLink({
  href,
  eventName,
  eventProps,
  className,
  children,
}: {
  href: string;
  eventName: string;
  eventProps?: AnalyticsProperties;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      download
      className={className}
      onClick={() => trackEvent(eventName, eventProps)}
    >
      {children}
    </a>
  );
}
