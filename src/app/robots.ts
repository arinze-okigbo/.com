import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    // Everything public is crawlable. The OG-card endpoint is fetched by social
    // crawlers and image search, so it stays allowed too.
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://arinzeokigbo.com/sitemap.xml",
    host: "https://arinzeokigbo.com",
  };
}
