import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Image from "next/image";
import { IntentLink } from "@/components/hive/IntentLink";
import { MinPage, MinSection } from "@/components/minimal/Page";
import { projects } from "@/content/editorial";
import { NYC_LIVE_LABEL, NYC_LIVE_URL } from "@/content/links";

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
  return {
    title: project.name,
    description: project.description,
    openGraph: { images: [`/api/og?title=${encodeURIComponent(project?.name ?? slug)}`] }, alternates: { canonical: `https://arinzeokigbo.com/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  if (slug === "astra-hive") permanentRedirect("/lab");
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
