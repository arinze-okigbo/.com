import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IntentLink } from "@/components/hive/IntentLink";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { getPublishedPost, getPublishedPosts } from "@/content/writing/posts";
import { renderPostBody } from "@/content/writing/render";
import { renderArticleInline } from "@/lib/hive/ArticleInline";
import { getHiveContent } from "@/lib/hive/feeds";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { substack } = await getHiveContent();
  return [
    ...substack.items.map((p) => ({ slug: p.slug })),
    ...getPublishedPosts()
      .filter((post) => !substack.items.some((remote) => remote.slug === post.slug))
      .map((p) => ({ slug: p.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { substack } = await getHiveContent();
  const post = substack.items.find((p) => p.slug === slug);
  const local = getPublishedPost(slug);
  if (post) return { title: post.title, description: post.subtitle, openGraph: { images: [`/api/og?title=${encodeURIComponent(post.title)}`] }, alternates: { canonical: `https://arinzeokigbo.com/writing/${slug}` } };
  if (local) return { title: local.frontmatter.title, description: local.frontmatter.description, openGraph: { images: [`/api/og?title=${encodeURIComponent(local.frontmatter.title)}`] }, alternates: { canonical: `https://arinzeokigbo.com/writing/${slug}` } };
  return { title: "Article not found" };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const { substack } = await getHiveContent();
  const post = substack.items.find((p) => p.slug === slug);
  const local = getPublishedPost(slug);
  if (!post && !local) notFound();
  const title = post?.title ?? local!.frontmatter.title;
  const intro = post?.subtitle ?? local!.frontmatter.description;
  const date = post?.date ?? local!.frontmatter.date;
  return (
    <MinPage label="Writing" title={title} intro={intro}>
      <MinSection label={new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}>
        <article className="min-article">
          {post
            ? post.blocks.map((b, i) =>
                b.type === "heading" ? (
                  b.level <= 2 ? <h2 id={b.id} key={i}>{renderArticleInline(b.inline, b.text)}</h2> : <h3 id={b.id} key={i}>{renderArticleInline(b.inline, b.text)}</h3>
                ) : b.type === "quote" ? (
                  <blockquote key={i}>{renderArticleInline(b.inline, b.text)}</blockquote>
                ) : b.type === "code" ? (
                  <pre key={i}><code>{renderArticleInline(b.inline, b.text)}</code></pre>
                ) : b.type === "list-item" ? (
                  <p key={i}>• {renderArticleInline(b.inline, b.text)}</p>
                ) : (
                  <p key={i}>{renderArticleInline(b.inline, b.text)}</p>
                ),
              )
            : renderPostBody(local!.body)}
        </article>
        <p className="min-links">
          <IntentLink href="/writing">All writing ↗</IntentLink>
          {post ? <a href={post.url}>Read on Substack ↗</a> : null}
        </p>
      </MinSection>
    </MinPage>
  );
}
