// @vitest-environment node
import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { getAllDocs, getDocSlugs } from "@/lib/docs";

const DOCS_DIR = path.join(process.cwd(), "content", "docs");

describe("docs content integrity", () => {
  it("loads all 24 docs with valid metadata and parents", () => {
    const docs = getAllDocs();
    const slugs = new Set(getDocSlugs());
    const bySlug = new Map(docs.map((doc) => [doc.slug, doc]));

    expect(docs).toHaveLength(24);
    for (const childSlug of [
      "claude",
      "codex",
      "cursor",
      "copilot",
      "antigravity",
      "grok",
      "opencode",
      "pi",
      "cloud-and-headless",
    ]) {
      expect(bySlug.get(childSlug)?.parent).toBe("tracing");
    }
    for (const doc of docs) {
      expect(doc.title.trim().length).toBeGreaterThan(0);
      expect(doc.description.trim().length).toBeGreaterThan(0);
      expect(Number.isFinite(doc.order)).toBe(true);
      if (doc.parent) {
        expect(slugs.has(doc.parent)).toBe(true);
      }
    }
  });

  it("groups top-level docs into sidebar sections", () => {
    const inSection = (section?: string) =>
      getAllDocs()
        .filter((doc) => !doc.parent && doc.section === section)
        .map((doc) => doc.slug);

    expect(inSection()).toEqual(["getting-started", "tracing"]);
    expect(inSection("Local")).toEqual([
      "search-tags",
      "usage-tokens",
      "evals",
      "ui",
      "skills",
      "cli-reference",
    ]);
    expect(inSection("OpenTelemetry")).toEqual(["otel", "otel-backends", "otel-receiver", "logfire"]);
    expect(inSection("Misc")).toEqual(["workbench"]);
  });

  it("has no broken internal /docs/<slug> links and no stale brew tap typo", () => {
    const slugs = new Set(getDocSlugs());
    const files = fs.readdirSync(DOCS_DIR).filter((f) => f.endsWith(".mdx"));

    for (const file of files) {
      const text = fs.readFileSync(path.join(DOCS_DIR, file), "utf-8");
      expect(text).not.toContain("duncanmckinnon/tap/thirdeye");

      const linkRegex = /\]\(\/docs\/([^)#\s]+)(?:#[^)\s]*)?\)/g;
      let match: RegExpExecArray | null;
      while ((match = linkRegex.exec(text)) !== null) {
        expect(
          slugs.has(match[1]),
          `Broken internal link /docs/${match[1]} in ${file}`,
        ).toBe(true);
      }
    }
  });
});
