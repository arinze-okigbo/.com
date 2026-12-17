import type { Metadata } from "next";
import { MinPage, MinSection } from "@/components/minimal/Page";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Work history: Splita co-founder and CEO, Cyera security engineering, NYU computer science. Queralt Inc. is a previous role.",
  alternates: { canonical: "https://arinzeokigbo.com/work" },
};

const ROLES = [
  ["2024 to now", "Splita", "Co-founder and CEO", "Commit-first group payments. Everyone approves their share before the merchant is paid. Splita never holds funds. Raising pre-seed.", "https://splita.co", "splita.co"],
  ["2026 to now", "Cyera", "GRC and Security Engineering Intern, Office of the CISO", "Agentic security and GRC engineering: vendor risk, identity, and control systems for AI agents, with human approval and audit trails.", "https://www.cyera.io", "cyera.io"],
  ["2028", "NYU", "Computer Science, Class of 2028", "Transferred from Trinity College. Coursework alongside building Splita and security engineering at Cyera.", "https://www.nyu.edu", "nyu.edu"],
  ["Previous role", "Queralt Inc.", "Cybersecurity Researcher and Software Development Intern", "Browser-native authentication: FIDO2, PKI, and Microsoft Entra ID. Government-level digital identity work in Senegal and Nigeria.", "https://www.queraltinc.com", "queraltinc.com"],
  ["Earlier", "TechBuzz", "Founder", "Technology and society media platform built as a teenager: site, writers, editorial direction, operations.", null, null],
  ["2018", "Ventures Platform", "Intern", "Data security, server management, and operations in Nigeria.", null, null],
] as const;

export default function WorkPage() {
  return (
    <MinPage label="Work" title="Work." intro="Splita, Cyera, and NYU now. Queralt before that.">
      <MinSection label="01 / Roles">
        <ul className="min-rows">
          {ROLES.map(([year, org, role, line, href, link]) => (
            <li key={org}>
              <span className="min-year">{year}</span>
              <span>
                <strong>{org}</strong>
                <em>{role}</em>
                <p>{line}</p>
                {href ? <a href={href}>{link} ↗</a> : null}
              </span>
            </li>
          ))}
        </ul>
      </MinSection>
    </MinPage>
  );
}
