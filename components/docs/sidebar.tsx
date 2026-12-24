"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface DocItem {
  slug: string;
  title: string;
  parent?: string;
  section?: string;
}

interface SidebarProps {
  docs: DocItem[];
}

function NavTree({
  docs,
  pathname,
  parentSlug,
  section,
  depth,
  onNavigate,
}: {
  docs: DocItem[];
  pathname: string;
  parentSlug?: string;
  section?: string;
  depth: number;
  onNavigate: () => void;
}) {
  const items = docs.filter((d) =>
    parentSlug ? d.parent === parentSlug : !d.parent && d.section === section,
  );
  if (items.length === 0) return null;

  return (
    <ul className={depth > 0 ? "ml-3 mt-1 space-y-0.5 border-l border-brand-border/70 pl-2" : "space-y-1"}>
      {items.map((doc) => (
        <NavItem
          key={doc.slug}
          doc={doc}
          docs={docs}
          pathname={pathname}
          depth={depth}
          onNavigate={onNavigate}
        />
      ))}
    </ul>
  );
}

function NavItem({
  doc,
  docs,
  pathname,
  depth,
  onNavigate,
}: {
  doc: DocItem;
  docs: DocItem[];
  pathname: string;
  depth: number;
  onNavigate: () => void;
}) {
  const href = `/docs/${doc.slug}`;
  const isActive = pathname === href;
  const children = docs.filter((d) => d.parent === doc.slug);
  const hasChildren = children.length > 0;
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <li>
      <div className="flex min-w-0 items-center gap-1">
        <Link
          href={href}
          onClick={() => {
            onNavigate();
            if (hasChildren) setIsExpanded(true);
          }}
          className={`flex-1 min-w-0 block truncate whitespace-nowrap px-3 py-1.5 rounded-lg text-[13.5px] leading-snug transition-colors ${
            isActive
              ? "bg-brand-accent-primary/10 text-brand-accent-primary border-l-2 border-brand-accent-primary"
              : depth > 0
                ? "text-brand-text-muted hover:text-brand-text-primary"
                : "text-brand-text-secondary hover:text-brand-text-primary"
          }`}
        >
          {doc.title}
        </Link>
        {hasChildren && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-brand-text-muted hover:text-brand-text-primary transition-colors"
            aria-label={isExpanded ? "Collapse" : "Expand"}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className={`transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`}
            >
              <path
                d="M5 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
      {hasChildren && isExpanded && (
        <NavTree
          docs={docs}
          pathname={pathname}
          parentSlug={doc.slug}
          depth={depth + 1}
          onNavigate={onNavigate}
        />
      )}
    </li>
  );
}

export function Sidebar({ docs }: SidebarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Pages without a section come first, then each section in page order.
  const sections = [
    undefined,
    ...new Set(docs.flatMap((d) => (!d.parent && d.section ? [d.section] : []))),
  ];
  const navLinks = sections.map((section) => (
    <div key={section ?? "start"} className={section ? "mt-6" : undefined}>
      {section && (
        <h2 className="mb-1.5 px-3 text-xs font-semibold uppercase tracking-wider text-brand-text-muted">
          {section}
        </h2>
      )}
      <NavTree
        docs={docs}
        pathname={pathname}
        section={section}
        depth={0}
        onNavigate={() => setIsOpen(false)}
      />
    </div>
  ));

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="docs-mobile-nav"
        className="lg:hidden fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-50 inline-flex items-center gap-2 rounded-full bg-brand-accent-primary px-4 py-2.5 text-sm font-semibold text-brand-bg-primary shadow-lg shadow-black/40"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
          {isOpen ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h10" />
          )}
        </svg>
        {isOpen ? "Close" : "Menu"}
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        id="docs-mobile-nav"
        className={`lg:hidden fixed top-14 bottom-0 left-0 z-40 w-[min(17.5rem,85vw)] overflow-y-auto overscroll-contain border-r border-brand-border bg-brand-bg-primary px-4 pb-24 pt-4 transition-[transform,visibility] duration-200 ${
          isOpen ? "translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <nav>{navLinks}</nav>
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-[17.5rem] shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-brand-border p-4">
        <nav>{navLinks}</nav>
      </aside>
    </>
  );
}
