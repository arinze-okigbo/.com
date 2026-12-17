import type { Metadata } from "next";
import Home from "@/components/minimal/Home";
import "@/components/minimal/minimal.css";

export const metadata: Metadata = {
  title: "Arinze Okigbo: AI, Cybersecurity, Entrepreneurship",
  description:
    "Arinze Okigbo works on AI, cybersecurity, and entrepreneurship. Co-founder and CEO of Splita, security engineering intern in the Office of the CISO at Cyera, computer science at NYU, Class of 2028.",
  alternates: { canonical: "https://arinzeokigbo.com/" },
  openGraph: {
    type: "profile",
    url: "https://arinzeokigbo.com/",
    siteName: "Arinze Okigbo",
    title: "Arinze Okigbo: AI, Cybersecurity, Entrepreneurship",
    description:
      "Co-founder and CEO of Splita. Security engineering at Cyera. Computer science at NYU, Class of 2028.",
    images: [{ url: "/portrait.webp", width: 800, height: 800, alt: "Portrait of Arinze Okigbo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arinze Okigbo: AI, Cybersecurity, Entrepreneurship",
    description:
      "Co-founder and CEO of Splita. Security engineering at Cyera. Computer science at NYU, Class of 2028.",
    images: ["/portrait.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://arinzeokigbo.com/#profile",
      url: "https://arinzeokigbo.com/",
      name: "Arinze Okigbo",
      mainEntity: { "@id": "https://arinzeokigbo.com/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://arinzeokigbo.com/#person",
      name: "Arinze Okigbo",
      alternateName: "Arinzechukwu Okigbo",
      url: "https://arinzeokigbo.com/",
      image: "https://arinzeokigbo.com/portrait.webp",
      jobTitle: "Co-founder and CEO, Splita",
      description:
        "Works on AI, cybersecurity, and entrepreneurship. Previously a cybersecurity researcher at Queralt Inc.",
      worksFor: [
        { "@type": "Organization", name: "Splita Inc.", url: "https://splita.co" },
        { "@type": "Organization", name: "Cyera", url: "https://www.cyera.io" },
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "New York University" },
        { "@type": "CollegeOrUniversity", name: "Trinity College" },
      ],
      knowsAbout: [
        "Artificial intelligence",
        "Cybersecurity",
        "Entrepreneurship",
        "Digital identity",
        "Group payments",
      ],
      sameAs: [
        "https://www.linkedin.com/in/arinzeokigbo",
        "https://github.com/arinze-okigbo",
        "https://arinzeokigbo.substack.com",
        "https://www.instagram.com/arinze.okigbo",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://arinzeokigbo.com/#website",
      url: "https://arinzeokigbo.com/",
      name: "Arinze Okigbo",
      publisher: { "@id": "https://arinzeokigbo.com/#person" },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Home />
    </>
  );
}
