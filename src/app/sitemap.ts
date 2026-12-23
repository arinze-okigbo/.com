import type { MetadataRoute } from "next";
import { getPublishedSummaries } from "@/content/writing/posts";
import { projects } from "@/content/editorial";
import { getHiveContent } from "@/lib/hive/feeds";

const ORIGIN = "https://arinzeokigbo.com";
/** Static, hand-bumped date for pages whose content only changes in a deploy. */
const SITE_UPDATED = new Date("2026-12-23T00:00:00Z");

type Entry = MetadataRoute.Sitemap[number];
const STATIC_ROUTES: Array<[path: string, priority: number, frequency: Entry["changeFrequency"]]> = [
  ["", 1, "weekly"],
  ["/about", 0.8, "monthly"],
  ["/work", 0.8, "monthly"],
  ["/projects", 0.8, "monthly"],
  ["/writing", 0.8, "weekly"],
  ["/now", 0.6, "monthly"],
  ["/lab", 0.5, "monthly"],
  ["/contact", 0.5, "yearly"],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { substack } = await getHiveContent();
  const articles = [
    ...substack.items,
    ...getPublishedSummaries().filter(
      (post) => !substack.items.some((remote) => remote.slug === post.slug),
    ),
  ];
  return [
    ...STATIC_ROUTES.map(([path, priority, changeFrequency]) => ({
      url: `${ORIGIN}${path}`,
      lastModified: SITE_UPDATED,
      changeFrequency,
      priority,
    })),
    ...projects.map((p) => ({
      url: `${ORIGIN}/projects/${p.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      // The product launching next gets the same weight as the section indexes.
      priority: p.slug === "nyc-live" || p.slug === "splita" ? 0.8 : 0.6,
    })),
    ...articles.map((p) => ({
      url: `${ORIGIN}/writing/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
