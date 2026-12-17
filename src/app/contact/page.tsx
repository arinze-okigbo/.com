import type { Metadata } from "next";
import { MinPage, MinSection } from "@/components/minimal/Page";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Arinze Okigbo: Splita, Cyera, NYU. Email, LinkedIn, GitHub, Substack.",
  alternates: { canonical: "https://arinzeokigbo.com/contact" },
};

export default function ContactPage() {
  return (
    <MinPage label="Contact" title="Contact." intro="Build something worth committing to.">
      <MinSection label="01 / Reach me">
        <ul className="min-rows">
          <li><span className="min-year">Email</span><span><strong>arinze@splita.co</strong><p>Best for Splita and work.</p><a href="mailto:arinze@splita.co">Send email ↗</a></span></li>
          <li><span className="min-year">LinkedIn</span><span><strong>arinzeokigbo</strong><p>Professional updates.</p><a href="https://www.linkedin.com/in/arinzeokigbo">LinkedIn ↗</a></span></li>
          <li><span className="min-year">GitHub</span><span><strong>arinze-okigbo</strong><p>Code, including nyc-live.</p><a href="https://github.com/arinze-okigbo">GitHub ↗</a></span></li>
          <li><span className="min-year">Substack</span><span><strong>Arinze Okigbo</strong><p>AI agents, cybersecurity, building companies.</p><a href="https://arinzeokigbo.substack.com">Substack ↗</a></span></li>
        </ul>
      </MinSection>
    </MinPage>
  );
}
