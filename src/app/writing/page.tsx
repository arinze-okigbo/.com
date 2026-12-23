import type { Metadata } from "next";
import { WritingIndex } from "@/components/minimal/WritingIndex";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { getPublishedPosts } from "@/content/writing/posts";
import { getHiveContent } from "@/lib/hive/feeds";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Writing",
  description: "Writing by Arinze Okigbo on AI agents and control, cybersecurity and digital identity, and building companies.",
  path: "/writing",
});

export default async function WritingPage() {
  const { substack } = await getHiveContent();
  const articles = [
    ...substack.items.map((p) => ({ slug: p.slug, title: p.title, subtitle: p.subtitle, date: p.date })),
    ...getPublishedPosts()
      .filter((post) => !substack.items.some((remote) => remote.slug === post.slug))
      .map((post) => ({ slug: post.slug, title: post.frontmatter.title, subtitle: post.frontmatter.description, date: post.frontmatter.date })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  return (
    <MinPage crumbs={[{ name: "Writing", path: "/writing" }]} label="Writing" title="Writing." intro="AI agents and control, cybersecurity and digital identity, building companies.">
      <MinSection label="01 / Essays">
        <WritingIndex articles={articles} />
        <p className="min-note">
          Also on <a href="https://arinzeokigbo.substack.com">Substack</a> and <a href="/feed.xml">RSS</a>.
        </p>
      </MinSection>
    </MinPage>
  );
}
