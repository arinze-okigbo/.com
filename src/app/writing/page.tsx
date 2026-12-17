import type { Metadata } from "next";
import { WritingIndex } from "@/components/minimal/WritingIndex";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { getPublishedPosts } from "@/content/writing/posts";
import { getHiveContent } from "@/lib/hive/feeds";

export const metadata: Metadata = {
  title: "Writing",
  description: "Writing by Arinze Okigbo on AI agents and control, cybersecurity and digital identity, and building companies.",
  alternates: { canonical: "https://arinzeokigbo.com/writing" },
  openGraph: { title: "Writing | Arinze Okigbo", images: ["/api/og?title=Writing"] },
  twitter: { card: "summary_large_image", images: ["/api/og?title=Writing"] },
};

export default async function WritingPage() {
  const { substack } = await getHiveContent();
  const articles = [
    ...substack.items.map((p) => ({ slug: p.slug, title: p.title, subtitle: p.subtitle, date: p.date })),
    ...getPublishedPosts()
      .filter((post) => !substack.items.some((remote) => remote.slug === post.slug))
      .map((post) => ({ slug: post.slug, title: post.frontmatter.title, subtitle: post.frontmatter.description, date: post.frontmatter.date })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  return (
    <MinPage label="Writing" title="Writing." intro="AI agents and control, cybersecurity and digital identity, building companies.">
      <MinSection label="01 / Essays">
        <WritingIndex articles={articles} />
        <p className="min-note">
          Also on <a href="https://arinzeokigbo.substack.com">Substack ↗</a> and <a href="/feed.xml">RSS ↗</a>.
        </p>
      </MinSection>
    </MinPage>
  );
}
