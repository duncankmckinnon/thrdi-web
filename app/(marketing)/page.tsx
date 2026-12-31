import type { Metadata } from "next";
import { Hero } from "@/components/landing/hero";
import { SupportedPlatforms } from "@/components/landing/platforms";
import { TraceFlow } from "@/components/landing/trace-flow";
import { ExportAndCloud } from "@/components/landing/export-and-cloud";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features } from "@/components/landing/features";
import { CodeExample } from "@/components/landing/code-example";
import { CtaFooter } from "@/components/landing/cta-footer";

export const metadata: Metadata = {
  title: "thirdeye — Trace every agent session, locally",
  description:
    "Local-first observability for Claude Code, Codex, Cursor, Copilot, Antigravity, Grok Build, OpenCode, Pi, and any agent that emits OpenTelemetry — on your machine, headless VMs, and Cloud Agents, with live export to Logfire or any OpenTelemetry backend.",
};

export default function LandingPage() {
  return (
    <>
      <Hero />
      <section className="bg-brand-bg-secondary/50">
        <SupportedPlatforms />
        <TraceFlow />
      </section>
      <section>
        <ExportAndCloud />
      </section>
      <section className="bg-brand-bg-secondary/50">
        <HowItWorks />
      </section>
      <section className="py-16 sm:py-20">
        <CodeExample />
      </section>
      <section className="bg-brand-bg-secondary/50 sm:py-20">
        <Features />
      </section>
      <section className="sm:py-16">
        <CtaFooter />
      </section>
    </>
  );
}
