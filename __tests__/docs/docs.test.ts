// @vitest-environment node
import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { getAllDocs, getDocSlugs } from "@/lib/docs";

const DOCS_DIR = path.join(process.cwd(), "content", "docs");

describe("docs content integrity", () => {
  it("loads all 22 docs with valid metadata and parents", () => {
    const docs = getAllDocs();
    const slugs = new Set(getDocSlugs());
    const bySlug = new Map(docs.map((doc) => [doc.slug, doc]));

    expect(docs).toHaveLength(22);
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
