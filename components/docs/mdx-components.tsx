import { isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Mermaid } from "./mermaid";
import { DiagramContainer } from "./diagram-container";
import { UIPreview } from "./ui-preview";
import { TrackedDownloadLink } from "@/components/shared/tracked-link";
import { ScaleToFit } from "@/components/shared/scale-to-fit";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

// Headings can contain inline code, so collect text from nested elements too.
function headingId(children: ReactNode): string {
  const text = (node: ReactNode): string => {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(text).join("");
    if (isValidElement<{ children?: ReactNode }>(node)) return text(node.props.children);
    return "";
  };
  return slugify(text(children));
}

export const mdxComponents: Record<string, React.ComponentType<any>> = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => {
    const id = headingId(props.children);
    return (
      <h1
        id={id}
        className="text-3xl font-bold tracking-tight text-brand-text-primary mt-10 mb-4 text-balance scroll-mt-24"
        {...props}
      />
    );
  },
  h2: (props: ComponentPropsWithoutRef<"h2">) => {
    const id = headingId(props.children);
    return (
      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-brand-text-primary mt-10 mb-4 text-balance scroll-mt-24"
        {...props}
      />
    );
  },
  h3: (props: ComponentPropsWithoutRef<"h3">) => {
    const id = headingId(props.children);
    return (
      <h3
        id={id}
        className="text-xl font-semibold tracking-tight text-brand-text-primary mt-7 mb-2.5 text-balance scroll-mt-24"
        {...props}
      />
    );
  },
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="text-brand-text-secondary leading-relaxed mb-4" {...props} />
  ),
  a: ({ href, ...rest }: ComponentPropsWithoutRef<"a">) => {
    const isExternal = typeof href === "string" && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className="text-brand-accent-primary hover:underline"
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      />
    );
  },
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="bg-brand-bg-tertiary px-1.5 py-0.5 rounded text-sm font-mono box-decoration-clone"
      {...props}
    />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className="bg-brand-bg-secondary border border-brand-border rounded-xl p-4 overflow-x-auto mb-4"
      {...props}
    />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="list-disc list-inside space-y-1 text-brand-text-secondary mb-4"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="list-decimal list-inside space-y-1 text-brand-text-secondary mb-4"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="border-l-2 border-brand-accent-primary bg-brand-bg-secondary/50 p-4 rounded-r-lg mb-4"
      {...props}
    />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-brand-border bg-brand-bg-secondary/30">
      <table className="w-full border-collapse text-left text-sm leading-relaxed text-brand-text-secondary" {...props} />
    </div>
  ),
  thead: (props: ComponentPropsWithoutRef<"thead">) => (
    <thead className="border-b border-brand-border bg-brand-bg-secondary/80 text-xs uppercase tracking-wider text-brand-text-muted" {...props} />
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th className="whitespace-nowrap px-4 py-3 text-left font-semibold text-brand-text-primary" {...props} />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      className="px-4 py-3 align-top text-brand-text-secondary first:whitespace-nowrap first:font-medium first:text-brand-text-primary [&_code]:whitespace-nowrap [&_code]:rounded [&_code]:bg-brand-bg-tertiary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-brand-text-primary [&_a]:text-brand-accent-primary [&_a]:hover:underline [&_strong]:font-semibold [&_strong]:text-brand-text-primary"
      {...props}
    />
  ),
  tr: (props: ComponentPropsWithoutRef<"tr">) => (
    <tr className="border-b border-brand-border/60 last:border-b-0 transition-colors hover:bg-brand-bg-secondary/50" {...props} />
  ),
  Mermaid,
  DiagramContainer,
  // The mock-up is a fixed-width picture of the UI, so it shrinks to fit a phone.
  UIPreview: () => (
    <ScaleToFit minWidth={760} className="not-prose my-6 rounded-xl [&>div>div]:!m-0">
      <UIPreview />
    </ScaleToFit>
  ),
  TrackedDownloadLink,
};
