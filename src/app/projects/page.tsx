import type { Metadata } from "next";
import Image from "next/image";
import { IntentLink } from "@/components/hive/IntentLink";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Projects by Arinze Okigbo: Splita, nyc-live, SkyView, and browser-native identity research.",
  path: "/projects",
});

const PROJECTS = [
  ["Company", "Splita", "Commit-first group payments", "Everyone commits before anyone pays.", "/brand/splita-supplied.jpg", "Splita logo", "/projects/splita"],
  ["Live platform", "nyc-live", "Live NYC data for agents", "35 live feeds, Ask NYC, and a public MCP server, with timestamps and sources on every answer.", "/projects/nyc-live/dashboard-dark.jpg", "nyc-live dashboard", "/projects/nyc-live"],
  ["Project", "SkyView", "Live globe", "What is moving overhead, layered on one globe.", "/project-media/skyview-globe.jpg", "SkyView globe", "/projects/skyview"],
  ["Previous research", "Browser-native identity", "FIDO2, PKI, Entra ID", "Passwordless authentication across the browser boundary, at Queralt Inc.", "/brand/queralt.png", "Queralt logo", "/projects/browser-authentication"],
] as const;

const MORE = [
  ["LinkedIn+", "Browser tooling", "/projects/linkedin-plus"],
  ["Campus Bookshelf", "Campus marketplace", "/projects/campus-bookshelf"],
  ["Homework Chatbot", "AI study assistant", "/projects/homework-chatbot"],
  ["Library Management", "Java application", "/projects/library-management"],
  ["Scanner", "C systems", "/projects/scanner"],
] as const;

export default function ProjectsPage() {
  return (
    <MinPage crumbs={[{ name: "Projects", path: "/projects" }]} label="Projects" title="Projects." intro="Things I have built and run. Mini projects live under nyclive.arinzeokigbo.com.">
      <MinSection label="Selected">
        <ul className="min-tiles">
          {PROJECTS.map(([year, name, role, line, img, alt, href]) => (
            <li key={name}>
              <span className="min-tile-copy">
                <span className="min-year">{year}</span>
                <strong>{name}</strong>
                <em>{role}</em>
                <span>{line}</span>
                <IntentLink href={href}>
                  Open project <span aria-hidden="true">&gt;</span>
                </IntentLink>
              </span>
              <span className={`min-thumb${img.endsWith(".jpg") ? "" : " is-logo"}`}>
                <Image
                  src={img}
                  alt={alt}
                  width={960}
                  height={600}
                  sizes="(min-width: 961px) 600px, 94vw"
                />
              </span>
            </li>
          ))}
        </ul>
      </MinSection>
      <MinSection label="More" heading="More projects.">
        <ul className="min-rows">
          {MORE.map(([name, role, href]) => (
            <li key={name}>
              <span className="min-year">Project</span>
              <span>
                <strong>{name}</strong>
                <em>{role}</em>
                <IntentLink href={href}>Open project</IntentLink>
              </span>
            </li>
          ))}
        </ul>
      </MinSection>
    </MinPage>
  );
}
