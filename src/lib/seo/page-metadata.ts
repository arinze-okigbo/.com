import type { Metadata } from "next";

/** Canonical origin for every absolute URL a page declares. */
export const ORIGIN = "https://arinzeokigbo.com";
export const OG_SITE_NAME = "Arinze Okigbo";
export const X_HANDLE = "@ArinzeOkigbo";

/** Verified public profiles. Order is the order emitted in JSON-LD `sameAs`. */
export const SAME_AS = [
  "https://www.linkedin.com/in/arinzeokigbo",
  "https://github.com/arinze-okigbo",
  "https://x.com/ArinzeOkigbo",
  "https://arinzeokigbo.substack.com",
] as const;

type PageMetadataInput = {
  /** Page title without the site suffix; the root template appends it. */
  title: string;
  description: string;
  /** Root-relative path, for example `/about`. */
  path: string;
  type?: "website" | "article" | "profile";
  /** Social-card text; defaults to the title. */
  cardTitle?: string;
  /** Article field, used only when type is "article". */
  publishedTime?: string;
};

/**
 * One place that builds complete per-route metadata, so every page ships a
 * canonical URL plus matching Open Graph and Twitter cards.
 */
export function pageMetadata(input: PageMetadataInput): Metadata {
  const url = `${ORIGIN}${input.path}`;
  const card = input.cardTitle ?? input.title;
  const image = {
    url: `/api/og?title=${encodeURIComponent(card)}`,
    width: 1200,
    height: 630,
    alt: `${card} | Arinze Okigbo`,
  };
  const fullTitle = `${input.title} | ${OG_SITE_NAME}`;
  const type = input.type ?? "website";
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: OG_SITE_NAME,
      locale: "en_US",
      title: fullTitle,
      description: input.description,
      images: [image],
      ...(type === "article"
        ? {
            authors: [`${ORIGIN}/about`],
            ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
          }
        : {}),
      // Next types Open Graph as a union discriminated on `type`; the type here
      // is a runtime choice among its members, so assert the union once.
    } as NonNullable<Metadata["openGraph"]>,
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      creator: X_HANDLE,
      title: fullTitle,
      description: input.description,
      images: [image.url],
    },
  };
}
