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
          <li><span className="min-year">Email</span><span><a className="min-handle contact-email" href="mailto:arinze@splita.co">arinze@splita.co</a><p>Best for Splita and work.</p></span></li>
          <li><span className="min-year">LinkedIn</span><span><a className="min-handle" aria-label="LinkedIn" href="https://www.linkedin.com/in/arinzeokigbo">arinzeokigbo</a><p>Professional updates.</p></span></li>
          <li><span className="min-year">GitHub</span><span><a className="min-handle" aria-label="GitHub" href="https://github.com/arinze-okigbo">arinze-okigbo</a><p>Code, including nyc-live.</p></span></li>
          <li><span className="min-year">Substack</span><span><a className="min-handle" aria-label="Substack" href="https://arinzeokigbo.substack.com">Arinze Okigbo</a><p>AI agents, cybersecurity, building companies.</p></span></li>
          <li><span className="min-year">Splita</span><span><a className="min-handle" aria-label="Splita" href="https://splita.co">splita.co</a><p>Commit-first group payments.</p></span></li>
        </ul>
      </MinSection>
      <MinSection label="02 / Write">
        <ContactComposer />
      </MinSection>
    </MinPage>
  );
}
