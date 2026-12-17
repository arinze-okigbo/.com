import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IntentLink } from "@/components/hive/IntentLink";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { projects } from "@/content/editorial";

type Props = { params: Promise<{ slug: string }> };

const EXTRA: Record<string, { href: string; label: string }> = {
  "nyc-live": { href: "https://live.arinzeokigbo.com", label: "Live dashboard" },
  splita: { href: "https://splita.co", label: "splita.co" },
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `https://arinzeokigbo.com/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const extra = EXTRA[slug];
  const previous = slug === "browser-authentication";
  return (
    <MinPage
      label={previous ? "Project / Previous research" : "Project"}
      title={`${project.name}.`}
      intro={project.description}
    >
      <MinSection label="01 / Problem">
        <div className="min-prose"><p>{project.problem}</p></div>
      </MinSection>
      <MinSection label="02 / Build">
        <div className="min-prose"><p>{project.build}</p><p>{project.lesson}</p></div>
        <p className="min-note">{project.stack.join(" · ")}</p>
        <p className="min-links">
          {extra ? <a href={extra.href}>{extra.label} ↗</a> : null}
          <a href={project.url}>Source ↗</a>
          <IntentLink href="/projects">All projects ↗</IntentLink>
        </p>
      </MinSection>
    </MinPage>
  );
}
