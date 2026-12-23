import type { Metadata } from "next";
import { IntentLink } from "@/components/hive/IntentLink";
import { ProofLabMount } from "@/components/hive/ProofLabMount";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { NYC_LIVE_LABEL, NYC_LIVE_URL } from "@/content/links";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Lab",
  description: "Playable demos: commit-first payments, live NYC data for agents, and passkey authentication.",
  path: "/lab",
});

const DEMOS = [
  ["Playable", "Commit before anyone pays", "Splita in ten seconds", "Four people commit, then payment releases. On the home page.", "/", "Run it"],
  ["Live platform", "nyc-live", "NYC data for agents", "35 live feeds, Ask NYC, and a public MCP server, with timestamps and sources on every answer.", NYC_LIVE_URL, NYC_LIVE_LABEL],
  ["Previous research", "Passkeys", "FIDO2 and WebAuthn", "Browser-native authentication research from Queralt Inc., a previous role.", "/projects/browser-authentication", "Read the project"],
] as const;

export default function LabPage() {
  return (
    <MinPage crumbs={[{ name: "Lab", path: "/lab" }]} label="Lab" title="Lab." intro="Small things you can operate, not just read about.">
      <MinSection label="01 / Demos">
        <ul className="min-rows">
          {DEMOS.map(([year, name, role, line, href, link]) => (
            <li key={name}>
              <span className="min-year">{year}</span>
              <span>
                <strong>{name}</strong><em>{role}</em><p>{line}</p>
                {href.startsWith("http") ? <a href={href}>{link}</a> : <IntentLink href={href}>{link}</IntentLink>}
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
