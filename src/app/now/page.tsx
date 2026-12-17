import type { Metadata } from "next";
import { MinPage, MinSection } from "@/components/minimal/Page";

export const metadata: Metadata = {
  title: "Now",
  description: "What Arinze Okigbo is doing now: Splita, Cyera security engineering, NYU computer science.",
  alternates: { canonical: "https://arinzeokigbo.com/now" },
  openGraph: { title: "Now | Arinze Okigbo", images: ["/api/og?title=Now"] },
  twitter: { card: "summary_large_image", images: ["/api/og?title=Now"] },
};

export default function NowPage() {
  return (
    <MinPage label="Now / December 2026" title="Now." intro="Building Splita, security engineering at Cyera, studying computer science at NYU.">
      <MinSection label="01 / Current">
        <ul className="min-rows">
          <li><span className="min-year">Splita</span><span><strong>Co-founder and CEO</strong><p>Commit-first group payments. Raising pre-seed.</p><a href="https://splita.co">splita.co ↗</a></span></li>
          <li><span className="min-year">Cyera</span><span><strong>GRC and Security Engineering Intern</strong><p>Office of the CISO. Agentic security, vendor risk, and identity.</p></span></li>
          <li><span className="min-year">NYU</span><span><strong>Computer Science, Class of 2028</strong><p>New York City.</p></span></li>
          <li><span className="min-year">Writing</span><span><strong>AI agents and control</strong><p>How do you stop an AI agent you built yourself?</p><a href="https://arinzeokigbo.substack.com/p/how-do-you-stop-an-ai-agent-you-built">Read on Substack ↗</a></span></li>
        </ul>
      </MinSection>
    </MinPage>
  );
}
