import type { Metadata } from "next";
import { ContactComposer } from "@/components/hive/Interactions";
import { MinPage, MinSection } from "@/components/minimal/Page";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Arinze Okigbo: Splita, Cyera, NYU. Email, LinkedIn, GitHub, Substack.",
  alternates: { canonical: "https://arinzeokigbo.com/contact" },
  openGraph: { title: "Contact | Arinze Okigbo", images: ["/api/og?title=Contact"] },
  twitter: { card: "summary_large_image", images: ["/api/og?title=Contact"] },
};

export default function ContactPage() {
  return (
    <MinPage label="Contact" title="Contact." intro="Build something worth committing to.">
      <MinSection label="01 / Reach me">
        <ul className="min-rows">
          <li><span className="min-year">Email</span><span><strong>arinze@splita.co</strong><p>Best for Splita and work.</p><a className="contact-email" href="mailto:arinze@splita.co">arinze@splita.co</a></span></li>
          <li><span className="min-year">LinkedIn</span><span><strong>arinzeokigbo</strong><p>Professional updates.</p><a href="https://www.linkedin.com/in/arinzeokigbo" aria-label="LinkedIn">LinkedIn ↗</a></span></li>
          <li><span className="min-year">GitHub</span><span><strong>arinze-okigbo</strong><p>Code, including nyc-live.</p><a href="https://github.com/arinze-okigbo" aria-label="GitHub">GitHub ↗</a></span></li>
          <li><span className="min-year">Substack</span><span><strong>Arinze Okigbo</strong><p>AI agents, cybersecurity, building companies.</p><a href="https://arinzeokigbo.substack.com" aria-label="Substack">Substack ↗</a></span></li>
        <li><span className="min-year">Splita</span><span><strong>splita.co</strong><p>Commit-first group payments.</p><a href="https://splita.co" aria-label="Splita">Splita ↗</a></span></li>
        </ul>
      </MinSection>
      <MinSection label="02 / Write">
        <ContactComposer />
      </MinSection>
    </MinPage>
  );
}
