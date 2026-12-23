import type { ReactNode } from "react";
import { IntentLink } from "@/components/hive/IntentLink";
import { JsonLd, breadcrumbLd, type Crumb } from "@/components/seo/JsonLd";

/** Shared subpage shell: same light Apple system as home. */
export function MinPage({
  label,
  title,
  intro,
  crumbs,
  children,
}: {
  label: string;
  title: string;
  intro: string;
  /** Trail after Home; emits BreadcrumbList JSON-LD when present. */
  crumbs?: Crumb[];
  children: ReactNode;
}) {
  // The label only earns its line when it adds context the title lacks.
  const showLabel = label.replace(/[.\s]/g, "").toLowerCase() !== title.replace(/[.\s]/g, "").toLowerCase();
  return (
    <div className="min">
      {crumbs?.length ? <JsonLd data={breadcrumbLd(crumbs)} /> : null}
      <section className="min-page-head" aria-label={title}>
        {showLabel ? <p className="min-label">{label}</p> : null}
        <h1 className="min-page-title">{title}</h1>
        <p className="min-page-intro">{intro}</p>
      </section>
      <div className="min-page-body">{children}</div>
      <nav className="min-page-foot" aria-label="Next">
        <p className="min-links">
          <IntentLink href="/">Home</IntentLink>
          <IntentLink href="/work">Work</IntentLink>
          <IntentLink href="/projects">Projects</IntentLink>
          <IntentLink href="/writing">Writing</IntentLink>
          <IntentLink href="/contact">Contact</IntentLink>
        </p>
      </nav>
    </div>
  );
}

export function MinSection({
  label,
  heading,
  children,
}: {
  label: string;
  heading?: string;
  children: ReactNode;
}) {
  // Section labels were numbered ("01 / Roles"); numbering implied a sequence
  // that is not there, so only a real heading is rendered.
  return (
    <section className="min-section" aria-label={heading ?? label.replace(/^\d+\s*\/\s*/, "")}>
      {heading ? <h2 className="min-h2">{heading}</h2> : null}
      {children}
    </section>
  );
}
