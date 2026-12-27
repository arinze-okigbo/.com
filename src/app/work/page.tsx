import type { Metadata } from "next";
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
  ["2025 to now", "Splita", "Co-founder and CEO", "Commit-first group payments. Everyone commits to their share before anyone pays, and the merchant is paid once the group has committed. Splita is the authorization layer and never holds funds. Raising pre-seed.", "https://splita.co", "splita.co"],
  ["2026 to now", "Cyera", "GRC and Security Engineering Intern, Office of the CISO", "Agentic security and GRC engineering: vendor risk, identity, and control systems for AI agents, with human approval and audit trails.", "https://www.cyera.io", "cyera.io"],
  ["2028", "NYU", "Computer Science, Class of 2028", "Transferred from Trinity College. Coursework alongside building Splita and security engineering at Cyera.", "https://www.nyu.edu", "nyu.edu"],
  ["Previous role", "Queralt Inc.", "Cybersecurity Researcher and Software Development Intern", "Browser-native authentication: FIDO2, PKI, and Microsoft Entra ID. Government-level digital identity work in Senegal and Nigeria.", "https://www.queraltinc.com", "queraltinc.com"],
  ["Earlier", "TechBuzz", "Founder", "Technology and society media platform built as a teenager: site, writers, editorial direction, operations.", null, null],
  ["2018", "Ventures Platform", "Intern", "Data security, server management, and operations in Nigeria.", null, null],
] as const;

/** One curated visual per experience. Existing assets only: nothing is stock,
 *  generated or invented, and each caption says exactly what the picture is. */
const VISUALS: Record<
  string,
  {
    src: string;
    alt: string;
    caption: string;
    kind: "logo" | "shot";
    zoom?: number;
    position?: string;
    /** "is-mark": small square source logo, rendered near native size. */
    className?: string;
  }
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
    src: "/brand/queralt.png",
    alt: "Queralt Inc. logo",
    caption: "Queralt Inc., previous role",
    kind: "logo",
  },
  TechBuzz: {
    src: "/logos/techbuzz.jpeg",
    alt: "TechBuzz logo: the letters TB in black serif type",
    caption: "TechBuzz, founded as a teenager",
    kind: "logo",
    className: "is-mark",
  },
  "Ventures Platform": {
    src: "/logos/venturesplatform.jpeg",
    alt: "Ventures Platform logo: a gold line mark on navy",
    caption: "Ventures Platform, 2018 internship",
    kind: "logo",
    className: "is-mark",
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
