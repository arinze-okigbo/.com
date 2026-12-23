import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Image from "next/image";
import { IntentLink } from "@/components/hive/IntentLink";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORIGIN, pageMetadata } from "@/lib/seo/page-metadata";
import { projects } from "@/content/editorial";
import {
  NYC_LIVE_DESCRIPTION,
  NYC_LIVE_ENDPOINTS_URL,
  NYC_LIVE_LABEL,
  NYC_LIVE_MCP_URL,
  NYC_LIVE_METHODOLOGY_URL,
  NYC_LIVE_PROMPT_URL,
  NYC_LIVE_TITLE,
  NYC_LIVE_URL,
} from "@/content/links";

type Props = { params: Promise<{ slug: string }> };

const EXTRA: Record<string, { href: string; label: string }> = {
  "nyc-live": { href: NYC_LIVE_URL, label: NYC_LIVE_LABEL },
  splita: { href: "https://splita.co", label: "splita.co" },
};

const IMAGES: Record<string, { src: string; alt: string }> = {
  splita: { src: "/brand/splita-supplied.jpg", alt: "Splita" },
  skyview: { src: "/project-media/skyview-globe.jpg", alt: "SkyView globe" },
  "nyc-live": { src: "/projects/nyc-live/dashboard-dark.jpg", alt: "nyc-live dashboard" },
  "campus-bookshelf": { src: "/project-media/campus-bookshelf.png", alt: "Campus Bookshelf" },
  "homework-chatbot": { src: "/projects/homework-chatbot/repository.png", alt: "Homework Chatbot repository" },
  "browser-authentication": { src: "/brand/queralt.png", alt: "Queralt" },
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  if (slug === "nyc-live") {
    // The title is an exact string, so it bypasses the "| Arinze Okigbo" template.
    const base = pageMetadata({ title: NYC_LIVE_TITLE, description: NYC_LIVE_DESCRIPTION, path: `/projects/${slug}` });
    return {
      ...base,
      title: { absolute: NYC_LIVE_TITLE },
      openGraph: { ...base.openGraph, title: NYC_LIVE_TITLE },
      twitter: { ...base.twitter, title: NYC_LIVE_TITLE },
    };
  }
  return pageMetadata({
    title: project.name,
    description: project.description,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  if (slug === "astra-hive") permanentRedirect("/lab");
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const extra = EXTRA[slug];
  const previous = slug === "browser-authentication";
  const url = `${ORIGIN}/projects/${slug}`;
  const projectLd: Record<string, unknown> =
    slug === "nyc-live"
      ? {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": `${url}#software`,
          name: "nyc-live",
          alternateName: project.name,
          description: NYC_LIVE_DESCRIPTION,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          url: NYC_LIVE_URL,
          mainEntityOfPage: url,
          sameAs: [NYC_LIVE_METHODOLOGY_URL],
          author: { "@id": `${ORIGIN}/#person` },
          inLanguage: "en-US",
        }
      : {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${url}#work`,
          name: project.name,
          description: project.description,
          url,
          mainEntityOfPage: url,
          creator: { "@id": `${ORIGIN}/#person` },
          inLanguage: "en-US",
        };
  return (
    <MinPage
      crumbs={[
        { name: "Projects", path: "/projects" },
        { name: project.name, path: `/projects/${slug}` },
      ]}
      label={previous ? "Project / Previous research" : "Project"}
      title={`${project.name}.`}
      intro={project.description}
    >
      <JsonLd data={projectLd} />
      {IMAGES[slug] ? (
        <MinSection label="Evidence">
          <figure className="min-figure">
            <Image src={IMAGES[slug].src} alt={IMAGES[slug].alt} width={960} height={600} />
            <figcaption>{project.name}: {project.description}</figcaption>
          </figure>
          <p className="min-links"><a href={IMAGES[slug].src}>View full-size image</a></p>
        </MinSection>
      ) : null}
      <MinSection label="Problem" heading="The problem.">
        <div className="min-prose"><p>{project.problem}</p></div>
      </MinSection>
      <MinSection label="Build" heading="The build.">
        <div className="min-prose"><p>{project.build}</p><p>{project.lesson}</p></div>
        <p className="min-note">{project.stack.join(" · ")}</p>
        <p className="min-links">
          {extra ? <a href={extra.href}>{extra.label}</a> : null}
          <a href={project.url}>Learn More</a>
          <IntentLink href="/projects">All projects</IntentLink>
        </p>
        {slug === "nyc-live" ? (
          <>
            <div role="region" aria-label="What nyc-live does" className="min-prose">
              <p>
                35 live feeds feed one map dashboard. Ask NYC is multi-turn, so follow-up questions keep their context, and
                Use my location answers for where you are. For AI agents, nyc-live serves live markdown and JSON endpoints, a
                copy-paste prompt, and a public MCP server.
              </p>
            </div>
            <div role="region" aria-label="Honest status" className="min-prose">
              <p>
                Typically 34 of the 35 feeds are fresh at any moment. DOT traffic speeds have been withheld since December 11
                rather than shown stale. Crowd density is a sampled estimate, not a headcount. The platform runs on one small
                VM and uses no paid APIs.
              </p>
            </div>
            <p className="min-links">
              <a href={NYC_LIVE_PROMPT_URL}>Prompt for any AI</a>
              <a href={NYC_LIVE_ENDPOINTS_URL}>Live endpoints (markdown and JSON)</a>
              <a href={NYC_LIVE_MCP_URL}>Public MCP server</a>
              <a href={NYC_LIVE_METHODOLOGY_URL}>Methodology</a>
            </p>
          </>
        ) : null}
        {slug === "scanner" ? (
          <div role="region" aria-label="Actual scanner output" className="min-prose">
            <p>Scanner input and output, as committed.</p>
            <p className="min-links">
              <a href="/projects/scanner/input.pm">View input</a>
              <a href="/projects/scanner/run.txt">Full output</a>
            </p>
          </div>
        ) : null}
      </MinSection>
    </MinPage>
  );
}
