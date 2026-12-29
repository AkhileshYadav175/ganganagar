import { notFound } from "next/navigation";
import { contentPageMap, contentPages } from "@/lib/pages";
import { pageMeta } from "@/lib/seo";
import ContentPageView from "@/components/content/ContentPageView";

// Only the pages listed in src/lib/pages.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return contentPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  const page = contentPageMap[(await params).slug];
  if (!page) return {};
  return pageMeta({
    title: page.title,
    description: page.description,
    path: `/${page.slug}/`,
    ogTitle: page.ogTitle,
  });
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const page = contentPageMap[(await params).slug];
  if (!page) notFound();
  return <ContentPageView page={page} />;
}
