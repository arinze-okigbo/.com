import type { Metadata } from "next";
import Image from "next/image";
import { IntentLink } from "@/components/hive/IntentLink";
import { MinPage, MinSection } from "@/components/minimal/Page";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Arinze Okigbo: Splita, nyc-live, SkyView, and browser-native identity research.",
  alternates: { canonical: "https://arinzeokigbo.com/projects" },
  openGraph: { title: "Projects | Arinze Okigbo", images: ["/api/og?title=Projects"] },
  twitter: { card: "summary_large_image", images: ["/api/og?title=Projects"] },
};

const PROJECTS = [
  ["Company", "Splita", "Commit-first group payments", "Everyone commits before anyone pays.", "/brand/splita-supplied.jpg", "Splita logo", "/projects/splita"],
  ["Open source", "nyc-live", "Live NYC data for agents", "MCP server over cameras, subway, Citi Bike, 311, and weather, with provenance on every answer.", "/projects/nyc-live/local-dashboard.jpg", "nyc-live dashboard", "/projects/nyc-live"],
  ["Project", "SkyView", "Live globe", "What is moving overhead, layered on one globe.", "/project-media/skyview-globe.jpg", "SkyView globe", "/projects/skyview"],
  ["Previous research", "Browser-native identity", "FIDO2, PKI, Entra ID", "Passwordless authentication across the browser boundary, at Queralt Inc.", "/brand/queralt.png", "Queralt logo", "/projects/browser-authentication"],
] as const;

export default function ProjectsPage() {
  return (
    <MinPage label="Projects" title="Projects." intro="Things I have built and run. Mini projects live under nyclive.arinzeokigbo.com.">
      <MinSection label="01 / Selected">
        <ul className="min-work">
          {PROJECTS.map(([year, name, role, line, img, alt, href]) => (
            <li key={name}>
              <span className="min-year">{year}</span>
              <span className="min-thumb"><Image src={img} alt={alt} width={320} height={200} /></span>
              <span className="min-work-copy">
                <strong>{name}</strong><em>{role}</em><span>{line}</span>
                <IntentLink href={href}>Open project ↗</IntentLink>
              </span>
            </li>
          ))}
        </ul>
      </MinSection>
      <MinSection label="02 / More">
        <ul className="min-rows">
          {[
            ["LinkedIn+", "Browser tooling", "/projects/linkedin-plus"],
            ["Campus Bookshelf", "Campus marketplace", "/projects/campus-bookshelf"],
            ["Homework Chatbot", "AI study assistant", "/projects/homework-chatbot"],
            ["Library Management", "Java application", "/projects/library-management"],
            ["Scanner", "C systems", "/projects/scanner"],
          ].map(([name, role, href]) => (
            <li key={name}><span className="min-year">Project</span><span><strong>{name}</strong><em>{role}</em><IntentLink href={href}>Open project ↗</IntentLink></span></li>
          ))}
        </ul>
      </MinSection>
    </MinPage>
  );
}
