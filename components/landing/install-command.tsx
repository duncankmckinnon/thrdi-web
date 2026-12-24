"use client";

import { useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { CommandText } from "@/components/shared/command-text";
import { trackEvent } from "@/lib/analytics";

type Method = "brew" | "uv" | "pipx" | "pip";

const COMMANDS: Record<Method, string> = {
  brew: "brew install duncankmckinnon/tap/thirdeye",
  uv: "uv tool install thrdi",
  pipx: "pipx install thrdi",
  pip: "pip install thrdi",
};

const SIZE_CLASSES = {
  lg: "gap-2 py-2 pl-4 pr-2 text-[clamp(0.6875rem,3.45vw,0.8125rem)] sm:gap-4 sm:px-6 sm:py-4 sm:text-xl",
  md: "gap-3 px-5 py-3 text-base",
  sm: "gap-3 px-4 py-2.5 text-sm",
} as const;

export function InstallCommand({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const [method, setMethod] = useState<Method>("brew");
  const command = COMMANDS[method];

  return (
    <div className="flex min-w-0 max-w-full flex-col items-center gap-2">
      <div
        role="tablist"
        aria-label="Install method"
        className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-bg-secondary p-1 font-mono text-xs"
      >
        {(Object.keys(COMMANDS) as Method[]).map((m) => {
          const selected = m === method;
          return (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setMethod(m);
                trackEvent("install_method_selected", { method: m });
              }}
              className={`rounded-full px-3.5 py-1.5 transition-colors sm:px-3 sm:py-1 ${
                selected
                  ? "bg-brand-accent-primary/15 text-brand-accent-tertiary"
                  : "text-brand-text-muted hover:text-brand-text-primary"
              }`}
            >
              {m}
            </button>
          );
        })}
      </div>

      <div
        data-size={size}
        className={`flex max-w-full items-center rounded-xl border border-brand-border bg-brand-bg-secondary font-mono sm:overflow-x-auto ${SIZE_CLASSES[size]}`}
      >
        <span className="shrink-0 self-start text-brand-text-muted sm:self-auto">$</span>
        {/* On a phone the command wraps so all of it stays visible. */}
        <span className="min-w-0 text-left text-brand-text-primary sm:whitespace-nowrap">
          <CommandText text={command} />
        </span>
        <CopyButton
          text={command}
          trackName="install_command_copied"
          trackProps={{ method, source: "install_command" }}
          className="shrink-0 text-brand-text-muted hover:text-brand-text-primary transition-colors sm:ml-2"
        />
      </div>
    </div>
  );
}
