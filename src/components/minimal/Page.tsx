import type { ReactNode } from "react";
import { IntentLink } from "@/components/hive/IntentLink";

/** Shared minimalist subpage shell: same grid, type, and signature as home. */
export function MinPage({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="min">
      <section className="min-page-head" aria-label={title}>
        <p className="min-label">
          <span className="min-dot is-filled" aria-hidden="true" /> {label}
        </p>
        <h1 className="min-page-title">{title}</h1>
        <p className="min-page-intro">{intro}</p>
      </section>
      {children}
      <section className="min-section min-page-foot" aria-label="Next">
        <p className="min-links">
          <IntentLink href="/">Home ↗</IntentLink>
          <IntentLink href="/work">Work ↗</IntentLink>
          <IntentLink href="/projects">Projects ↗</IntentLink>
          <IntentLink href="/writing">Writing ↗</IntentLink>
          <IntentLink href="/contact">Contact ↗</IntentLink>
        </p>
      </section>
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
  return (
    <section className="min-section" aria-label={heading ?? label}>
      <p className="min-label">
        <span className="min-dot is-filled" aria-hidden="true" /> {label}
      </p>
      {heading ? <h2 className="min-h2">{heading}</h2> : null}
      {children}
    </section>
  );
}
