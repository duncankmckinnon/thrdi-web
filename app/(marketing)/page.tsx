import type { Metadata } from "next";
import { Hero } from "@/components/landing/hero";
import { SupportedPlatforms } from "@/components/landing/platforms";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features } from "@/components/landing/features";
import { CodeExample } from "@/components/landing/code-example";
import { CtaFooter } from "@/components/landing/cta-footer";

export const metadata: Metadata = {
  title: "thirdeye — Trace every agent session, locally",
  description:
    "Local-first observability for Claude Code, Codex, Cursor, Copilot, Antigravity, Grok Build, OpenCode, and Pi — on your machine, headless VMs, and Cloud Agents, with live export to Logfire or any OpenTelemetry backend.",
};

export default function LandingPage() {
  return (
    <>
      <Hero />
      <section className="bg-brand-bg-secondary/50">
        <SupportedPlatforms />
      </section>
      <section>
        <HowItWorks />
      </section>
      <section className="py-20 bg-brand-bg-secondary/50">
        <CodeExample />
      </section>
      <section className="py-20">
        <Features />
      </section>
      <section className="py-16 bg-brand-bg-secondary/50">
        <CtaFooter />
      </section>
    </>
  );
}
