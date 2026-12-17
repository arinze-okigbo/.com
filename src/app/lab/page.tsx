import type { Metadata } from "next";
import { IntentLink } from "@/components/hive/IntentLink";
import { ProofLabMount } from "@/components/hive/ProofLabMount";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { NYC_LIVE_LABEL, NYC_LIVE_URL } from "@/content/links";

export const metadata: Metadata = {
  title: "Lab",
  description: "Playable demos: commit-first payments, live NYC data for agents, and passkey authentication.",
  alternates: { canonical: "https://arinzeokigbo.com/lab" },
  openGraph: { title: "Lab | Arinze Okigbo", images: ["/api/og?title=Lab"] },
  twitter: { card: "summary_large_image", images: ["/api/og?title=Lab"] },
};

const DEMOS = [
  ["Playable", "Commit before anyone pays", "Splita in ten seconds", "Four people commit, then payment releases. On the home page.", "/", "Run it"],
  ["Open source", "nyc-live", "NYC data for agents", "Cameras, subway, Citi Bike, 311, and weather with provenance on every answer.", NYC_LIVE_URL, NYC_LIVE_LABEL],
  ["Previous research", "Passkeys", "FIDO2 and WebAuthn", "Browser-native authentication research from Queralt Inc., a previous role.", "/projects/browser-authentication", "Read the project"],
] as const;

export default function LabPage() {
  return (
    <MinPage label="Lab" title="Lab." intro="Small things you can operate, not just read about.">
      <MinSection label="01 / Demos">
        <ul className="min-rows">
          {DEMOS.map(([year, name, role, line, href, link]) => (
            <li key={name}>
              <span className="min-year">{year}</span>
              <span>
                <strong>{name}</strong><em>{role}</em><p>{line}</p>
                {href.startsWith("http") ? <a href={href}>{link} ↗</a> : <IntentLink href={href}>{link} ↗</IntentLink>}
              </span>
            </li>
          ))}
        </ul>
      </MinSection>
    <MinSection label="02 / Signatures" heading="Sign it. Verify it. Locally.">
        <ProofLabMount />
      </MinSection>
    </MinPage>
  );
}
