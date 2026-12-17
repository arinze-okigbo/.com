/**
 * Page metadata strings — `docs/05 §3.8`.
 *
 * Consumed by `src/app/layout.tsx` (frontend-core) and
 * `src/app/opengraph-image.tsx` (backend). Held here so the strings have one
 * home and cannot drift between the three surfaces that render them.
 *
 * Fixes `docs/00` Defect 8 (the `www.` inconsistency between `openGraph.url` and
 * `metadataBase`/`canonical`) and Defects 3 + 9 (OG pointing at a 4.9 MB square
 * portrait while declaring 1200×630). The OG image is generated at
 * `/opengraph-image`. A resized portrait recovered from repository history
 * is available separately at `/portrait.webp`; provenance is recorded in
 * `hive/research/portrait.json`.
 */

const TITLE = "Arinze Okigbo: AI, Cybersecurity, Entrepreneurship";

const DESCRIPTION =
  "Arinze Okigbo works on AI, cybersecurity, and entrepreneurship. Co-founder and CEO of Splita, security engineering at Cyera, computer science at NYU, Class of 2028.";

export const siteMetadata = {
  baseUrl: "https://arinzeokigbo.com",
  canonical: "https://arinzeokigbo.com",
  siteName: "Arinze Okigbo",
  title: TITLE,
  titleTemplate: "%s | Arinze Okigbo",
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: "https://arinzeokigbo.com",
    siteName: "Arinze Okigbo",
    title: TITLE,
    description: DESCRIPTION,
    image: {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Arinze Okigbo: AI, cybersecurity, and entrepreneurship.",
      type: "image/png",
    },
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    image: "/opengraph-image",
  },
  icon: "/favicon.ico",
} as const;

/** The three lines rendered into the generated OG image. `docs/05 §3.8`. */
export const openGraphImageLines: readonly string[] = [
  "Arinze Okigbo",
  "I work on AI, cybersecurity, and entrepreneurship.",
  "Splita · Cyera · NYU CS 2028",
];
