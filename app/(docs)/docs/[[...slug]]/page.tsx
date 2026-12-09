import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAllDocs, getDocBySlug, getDocSlugs, type DocMeta } from "@/lib/docs";
import { MDXContent, extractHeadings } from "@/lib/mdx";
import { measure, recordMetric } from "@/lib/observability";
import { mdxComponents } from "@/components/docs/mdx-components";
import { TableOfContents } from "@/components/docs/toc";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

function flattenDocsInSidebarOrder(docs: DocMeta[], parentSlug?: string): DocMeta[] {
  const result: DocMeta[] = [];
  for (const doc of docs) {
    if ((parentSlug ? doc.parent === parentSlug : !doc.parent)) {
      result.push(doc);
      result.push(...flattenDocsInSidebarOrder(docs, doc.slug));
    }
  }
  return result;
}

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug: [slug] }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const docSlug = slug?.[0];

  if (!docSlug) {
    return { title: "Documentation" };
  }

  if (!getDocSlugs().includes(docSlug)) {
    return { title: "Not Found" };
  }

  const { meta } = getDocBySlug(docSlug);
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function DocsPage({ params }: PageProps) {
  const { slug } = await params;
  const docSlug = slug?.[0];

  if (!docSlug) {
    redirect("/docs/getting-started");
  }

  const validSlugs = getDocSlugs();
  if (!validSlugs.includes(docSlug)) {
    recordMetric("docs.page_render", 1, { slug: "unknown", outcome: "not_found" });
    notFound();
  }

  const { meta, content, headings, prevDoc, nextDoc } = await measure(
    "docs.render",
    { "doc.slug": docSlug },
    async () => {
      const loaded = getDocBySlug(docSlug);
      const extracted = extractHeadings(loaded.content);
      const orderedDocs = flattenDocsInSidebarOrder(getAllDocs());
      const currentIndex = orderedDocs.findIndex((d) => d.slug === docSlug);
      return {
        ...loaded,
        headings: extracted,
        prevDoc: currentIndex > 0 ? orderedDocs[currentIndex - 1] : null,
        nextDoc:
          currentIndex >= 0 && currentIndex < orderedDocs.length - 1
            ? orderedDocs[currentIndex + 1]
            : null,
      };
    },
  );
  recordMetric("docs.page_render", 1, { slug: docSlug, outcome: "found" });

  return (
    <div className="flex">
      <article className="min-w-0 flex-1 prose prose-invert max-w-4xl px-6 py-10 sm:px-10 sm:py-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-text-primary mb-3 text-balance">
          {meta.title}
        </h1>
        <p className="text-base leading-relaxed text-brand-text-muted mb-8 text-pretty">{meta.description}</p>
        <MDXContent source={content} components={mdxComponents} />

        {(prevDoc || nextDoc) && (
          <nav
            aria-label="Documentation pagination"
            className="not-prose mt-14 grid grid-cols-1 gap-4 border-t border-brand-bg-tertiary pt-8 sm:grid-cols-2"
          >
            {prevDoc ? (
              <Link
                href={`/docs/${prevDoc.slug}`}
                className="flex min-w-0 flex-col rounded-xl border border-brand-bg-tertiary bg-brand-bg-secondary/50 p-4 transition-colors hover:border-brand-accent-primary/50"
              >
                <span className="text-xs font-medium uppercase tracking-wider text-brand-text-muted">
                  Previous
                </span>
                <span className="mt-1 max-w-full truncate text-sm font-semibold text-brand-text-primary">
                  {prevDoc.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextDoc ? (
              <Link
                href={`/docs/${nextDoc.slug}`}
                className="flex min-w-0 flex-col items-end rounded-xl border border-brand-bg-tertiary bg-brand-bg-secondary/50 p-4 text-right transition-colors hover:border-brand-accent-primary/50"
              >
                <span className="text-xs font-medium uppercase tracking-wider text-brand-text-muted">
                  Next
                </span>
                <span className="mt-1 max-w-full truncate text-sm font-semibold text-brand-text-primary">
                  {nextDoc.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}
      </article>
      <aside className="hidden xl:block w-60 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto py-12 pl-4 pr-4">
        <TableOfContents headings={headings} />
      </aside>
    </div>
  );
}
