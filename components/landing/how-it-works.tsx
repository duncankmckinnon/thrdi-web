import type { ReactNode } from "react";
import { CommandText } from "@/components/shared/command-text";

const steps: { number: string; title: string; description: ReactNode; code: string; icon: ReactNode }[] = [
  {
    number: "1",
    title: "Install",
    description:
      "One command on macOS, Linux, or Windows — browser UI and Pydantic Logfire support included.",
    code: "brew install duncankmckinnon/tap/thirdeye",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "Wire it up",
    description:
      "Choose your agents, bundled skills, where to export, and Cloud monitoring in one guided flow.",
    code: "thirdeye setup",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "Understand & improve your workflow",
    description:
      "List, search, tag, evaluate with rubrics, or inspect live nested traces in Logfire and the local UI.",
    code: 'thirdeye list && thirdeye search "auth refactor" --tag review',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="px-6 pb-16 pt-16 sm:pb-28 sm:pt-28 lg:px-8">
      <div className="mx-auto max-w-5xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[96rem]">
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">How it works</h2>
        </div>

        <div className="relative mt-12 sm:mt-20">
          {/* Connecting line — desktop only */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-border to-transparent lg:block" />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 2xl:gap-6">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex h-full flex-col items-center text-center">
                {/* Step number badge */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-accent-primary to-brand-accent-secondary text-brand-bg-primary shadow-lg shadow-brand-accent-primary/25">
                  {step.icon}
                </div>

                <h3 className="mt-5 text-lg font-semibold text-brand-text-primary sm:mt-6 lg:whitespace-nowrap">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-text-secondary text-pretty">
                  {step.description}
                </p>
                <div className="mt-5 flex w-full gap-2 rounded-lg border border-brand-border bg-brand-bg-secondary px-3 py-2 text-left font-mono text-xs sm:overflow-x-auto sm:whitespace-nowrap">
                  <span className="shrink-0 text-brand-text-muted">$</span>
                  <span className="min-w-0 text-brand-text-primary">
                    <CommandText text={step.code} />
                  </span>
                </div>

                {/* Arrow — mobile only, between steps */}
                {index < steps.length - 1 && (
                  <div aria-hidden="true" className="mt-6 text-brand-border lg:hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14" />
                      <path d="m19 12-7 7-7-7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
