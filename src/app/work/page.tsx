import type { Metadata } from "next";
import Image from "next/image";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { GlassPhoto } from "@/components/glass/GlassPhoto";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Work history: Splita co-founder and CEO, Cyera security engineering, NYU computer science. Queralt Inc. is a previous role.",
  path: "/work",
});

const ROLES = [
  ["2024 to now", "Splita", "Co-founder and CEO", "Commit-first group payments. Everyone approves their share before the merchant is paid. Splita never holds funds. Raising pre-seed.", "https://splita.co", "splita.co"],
  ["2026 to now", "Cyera", "GRC and Security Engineering Intern, Office of the CISO", "Agentic security and GRC engineering: vendor risk, identity, and control systems for AI agents, with human approval and audit trails.", "https://www.cyera.io", "cyera.io"],
  ["2028", "NYU", "Computer Science, Class of 2028", "Transferred from Trinity College. Coursework alongside building Splita and security engineering at Cyera.", "https://www.nyu.edu", "nyu.edu"],
  ["Previous role", "Queralt Inc.", "Cybersecurity Researcher and Software Development Intern", "Browser-native authentication: FIDO2, PKI, and Microsoft Entra ID. Government-level digital identity work in Senegal and Nigeria.", "https://www.queraltinc.com", "queraltinc.com"],
  ["Earlier", "TechBuzz", "Founder", "Technology and society media platform built as a teenager: site, writers, editorial direction, operations.", null, null],
  ["2018", "Ventures Platform", "Intern", "Data security, server management, and operations in Nigeria.", null, null],
] as const;

const LOGOS: Record<string, string> = {
  TechBuzz: "/brand/techbuzz.jpeg",
};

/** One curated visual per experience. Existing assets only: nothing is stock,
 *  generated or invented, and each caption says exactly what the picture is. */
const VISUALS: Record<
  string,
  { src: string; alt: string; caption: string; kind: "logo" | "shot"; zoom?: number; position?: string }
> = {
  Splita: {
    src: "/experience/splita-linkedin.jpg",
    alt: "Splita pitch cover: the Splita logo, the line Everyone commits before anyone pays, and a phone showing a Birthday Lunch group where all three participants have authorized their share",
    caption: "Splita pitch cover",
    kind: "shot",
  },
  Cyera: {
    src: "/experience/cyera-linkedin.jpg",
    alt: "Cyera summer internship graphic reading Proud to have completed my Cyera Summer Internship, Class of 2026, with the Cyera logo",
    caption: "Cyera summer internship",
    kind: "shot",
  },
  NYU: {
    src: "/experience/nyu-logo.png",
    alt: "NYU short logo",
    caption: "NYU",
    kind: "logo",
  },
  "Queralt Inc.": {
    src: "/experience/queralt-linkedin.jpg",
    alt: "Group photo of seven people standing in front of a Senegalese ministry of communication and telecommunications wall, from Arinze Okigbo's previous role at Queralt Inc.",
    caption: "Queralt Inc., previous role",
    kind: "shot",
  },
};

export default function WorkPage() {
  return (
    <MinPage crumbs={[{ name: "Work", path: "/work" }]} label="Work" title="Work." intro="Splita, Cyera, and NYU now. Queralt before that.">
      <MinSection label="01 / Roles">
        <ul className="min-rows">
          {ROLES.map(([year, org, role, line, href, link]) => (
            <li key={org}>
              <span className="min-year">{year}</span>
              <span>
                {LOGOS[org] ? (
                  <span className="company-logo"><Image src={LOGOS[org]} alt={`${org} logo`} width={96} height={48} /></span>
                ) : null}
                <strong>{org}</strong>
                <em>{role}</em>
                <p>{line}</p>
                {href ? <a href={href}>{link}</a> : null}
              </span>
              {VISUALS[org] ? (
                <GlassPhoto
                  {...VISUALS[org]}
                  sizes="(min-width: 1100px) 288px, (min-width: 721px) 30vw, 88vw"
                />
              ) : null}
            </li>
          ))}
        </ul>
      </MinSection>
    </MinPage>
  );
}
