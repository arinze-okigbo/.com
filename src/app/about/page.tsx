import type { Metadata } from "next";
import Image from "next/image";
import { MinPage, MinSection } from "@/components/minimal/Page";

export const metadata: Metadata = {
  title: "About",
  description:
    "Arinze Okigbo: co-founder and CEO of Splita, security engineering at Cyera, computer science at NYU Class of 2028. AI, cybersecurity, entrepreneurship.",
  alternates: { canonical: "https://arinzeokigbo.com/about" },
  openGraph: { title: "About | Arinze Okigbo", images: ["/api/og?title=About"] },
  twitter: { card: "summary_large_image", images: ["/api/og?title=About"] },
};

export default function AboutPage() {
  return (
    <MinPage
      label="About"
      title="Arinze Okigbo."
      intro="I work on AI, cybersecurity, and entrepreneurship. Control before capability. Commit before anyone pays."
    >
      <div className="min-about-portrait">
        <Image
          className="min-portrait min-portrait-about"
          src="/portrait.webp"
          alt="Portrait of Arinze Okigbo"
          width={160}
          height={160}
          priority
        />
      </div>
      <MinSection label="01 / Now">
        <div className="min-prose">
          <p>
            I am co-founder and CEO of Splita, commit-first group payments. I am a GRC and
            Security Engineering Intern in the Office of the CISO at Cyera. I study computer
            science at NYU, Class of 2028.
          </p>
          <p>
            Before Cyera I researched browser-native authentication at Queralt Inc.: FIDO2, PKI,
            and Microsoft Entra ID, including government-level digital identity work in Senegal
            and Nigeria. That is a previous role.
          </p>
        </div>
      </MinSection>
      <MinSection label="02 / Story" heading="Nigeria to New York.">
        <div className="min-prose">
          <p>
            I grew up in Nigeria and moved to the United States in 2021. I interned at Ventures
            Platform in 2018, founded TechBuzz as a teenager, sprinted at Trinity College (100m
            in 10.82s), then transferred to NYU.
          </p>
          <p>The throughline is systems people have to trust: identity, payments, and AI agents.</p>
        </div>
        <p className="min-coords">Nigeria 9.08° N, 8.68° E → New York City 40.71° N, 74.01° W</p>
      </MinSection>
    </MinPage>
  );
}
