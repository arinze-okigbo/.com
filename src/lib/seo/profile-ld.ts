import { NYC_LIVE_URL } from "@/content/links";
import { ORIGIN, SAME_AS } from "./page-metadata";

export const PROFILE_TITLE = "Arinze Okigbo: AI, Cybersecurity, Entrepreneurship";
export const PROFILE_SHORT_DESCRIPTION =
  "Co-founder and CEO of Splita. Security engineering at Cyera. Computer science at NYU, Class of 2028.";

/** Static on purpose: bumped by hand when the profile content materially changes. */
export const PROFILE_MODIFIED = "2026-12-23";

export const PERSON_ID = `${ORIGIN}/#person`;

/** Home-page JSON-LD graph: ProfilePage, Person, Splita, WebSite. */
export const profileGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${ORIGIN}/#profile`,
      url: `${ORIGIN}/`,
      name: PROFILE_TITLE,
      inLanguage: "en-US",
      dateModified: PROFILE_MODIFIED,
      isPartOf: { "@id": `${ORIGIN}/#website` },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Arinze Okigbo",
      givenName: "Arinze",
      familyName: "Okigbo",
      alternateName: "Arinzechukwu Okigbo",
      url: `${ORIGIN}/`,
      image: `${ORIGIN}/portrait.webp`,
      jobTitle: "Co-founder and CEO, Splita",
      description:
        "Works on AI, cybersecurity, and entrepreneurship. Co-founder and CEO of Splita and a GRC and security engineering intern in the Office of the CISO at Cyera. Previously a cybersecurity researcher at Queralt Inc.",
      homeLocation: {
        "@type": "Place",
        name: "New York City",
        address: {
          "@type": "PostalAddress",
          addressLocality: "New York",
          addressRegion: "NY",
          addressCountry: "US",
        },
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "New York University",
        url: "https://www.nyu.edu",
      },
      alumniOf: [{ "@type": "CollegeOrUniversity", name: "Trinity College" }],
      hasOccupation: [
        {
          "@type": "Occupation",
          name: "Co-founder and CEO, Splita",
          description:
            "Commit-first group payments: everyone commits to their share before anyone pays. Splita is the authorization layer and never holds funds.",
        },
        {
          "@type": "Occupation",
          name: "GRC and Security Engineering Intern, Office of the CISO, Cyera",
          description:
            "Agentic security and GRC engineering: vendor risk, identity, and control systems for AI agents.",
        },
      ],
      worksFor: [
        { "@id": `${ORIGIN}/#splita` },
        { "@type": "Organization", name: "Cyera", url: "https://www.cyera.io" },
      ],
      knowsAbout: [
        "Artificial intelligence",
        "AI agents",
        "Agentic security",
        "Cybersecurity",
        "Governance, risk, and compliance",
        "Digital identity",
        "FIDO2 and WebAuthn",
        "Public key infrastructure",
        "Model Context Protocol",
        "Group payments",
        "Entrepreneurship",
      ],
      subjectOf: [
        {
          "@type": "SoftwareApplication",
          name: "nyc-live",
          url: NYC_LIVE_URL,
          description:
            "Live platform giving people and AI agents current New York City data from 35 live feeds.",
          applicationCategory: "DeveloperApplication",
        },
        { "@type": "WebPage", name: "Splita", url: `${ORIGIN}/projects/splita` },
      ],
      sameAs: [...SAME_AS],
    },
    {
      "@type": "Organization",
      "@id": `${ORIGIN}/#splita`,
      name: "Splita Inc.",
      url: "https://splita.co",
      description:
        "Commit-first group payments. Everyone commits before anyone pays. Splita is the authorization layer and never holds funds.",
      founder: { "@id": PERSON_ID },
    },
    {
      "@type": "WebSite",
      "@id": `${ORIGIN}/#website`,
      url: `${ORIGIN}/`,
      name: "Arinze Okigbo",
      inLanguage: "en-US",
      description: PROFILE_SHORT_DESCRIPTION,
      publisher: { "@id": PERSON_ID },
    },
  ],
} as const;
