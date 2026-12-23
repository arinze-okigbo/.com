"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IntentLink } from "@/components/hive/IntentLink";
import { NYC_LIVE_LABEL, NYC_LIVE_URL } from "@/content/links";

const STATUSES = [
  "Splita: raising pre-seed",
  "Cyera: Office of the CISO",
  "NYU Computer Science, Class of 2028",
];

const PILLARS = [
  {
    name: "AI",
    proof:
      "I build agentic systems with guardrails: deterministic policy, human approval, and an audit trail for every action an agent takes.",
  },
  {
    name: "Cybersecurity",
    proof:
      "Security engineering in the Office of the CISO at Cyera. Before that, browser-native authentication research at Queralt: FIDO2, PKI, Microsoft Entra ID.",
  },
  {
    name: "Entrepreneurship",
    proof:
      "Co-founder and CEO of Splita. Everyone commits before anyone pays, so nobody fronts the bill and nobody chases it.",
  },
] as const;

const PEOPLE = ["Arinze", "Dayo", "Will", "Guest"] as const;

const WORK = [
  {
    year: "2024 to now",
    name: "Splita",
    role: "Co-founder and CEO",
    line: "Commit-first group payments. Everyone approves their share before the merchant is paid. Splita never holds funds.",
    img: "/brand/splita-supplied.jpg",
    alt: "Splita logo",
    href: "https://splita.co",
    link: "splita.co",
  },
  {
    year: "2026 to now",
    name: "Cyera",
    role: "GRC and Security Engineering Intern, Office of the CISO",
    line: "Agentic security and GRC engineering: vendor risk, identity, and control systems for AI agents.",
    img: "/brand/cyera.svg",
    alt: "Cyera logo",
    href: "/work",
    link: "Work history",
  },
  {
    year: "2026",
    name: "nyc-live",
    role: "Open source",
    line: "An MCP server that gives agents live New York City data: cameras, subway, Citi Bike, 311, weather, with provenance on every answer.",
    img: "/projects/nyc-live/local-dashboard.jpg",
    alt: "nyc-live dashboard screenshot",
    href: NYC_LIVE_URL,
    link: NYC_LIVE_LABEL,
  },
  {
    year: "Previous role",
    name: "Queralt Inc.",
    role: "Cybersecurity Researcher and Software Development Intern",
    line: "Browser-native authentication: FIDO2, PKI, and Microsoft Entra ID. Government-level digital identity work in Senegal and Nigeria.",
    img: "/brand/queralt.png",
    alt: "Queralt logo",
    href: "/work",
    link: "Work history",
  },
  {
    year: "Project",
    name: "SkyView",
    role: "Builder",
    line: "A live globe of what is moving overhead, built to be played with.",
    img: "/project-media/skyview-globe.jpg",
    alt: "SkyView globe screenshot",
    href: "/projects",
    link: "All projects",
  },
] as const;

function useNow() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () =>
      setNow(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "America/New_York",
        }).format(new Date()) + " ET, New York",
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function Home() {
  const [status, setStatus] = useState(0);
  const [pillar, setPillar] = useState(1);
  const [committed, setCommitted] = useState<boolean[]>([false, false, false, false]);
  const [paid, setPaid] = useState(false);
  const now = useNow();
  const rootRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  const resetPortrait = () => {
    const node = portraitRef.current;
    if (!node) return;
    node.removeAttribute("data-portrait-active");
    node.style.removeProperty("--portrait-x");
    node.style.removeProperty("--portrait-y");
  };
  const onPortraitMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = portraitRef.current;
    if (!node || event.pointerType !== "mouse") return;
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = node.getBoundingClientRect();
    node.setAttribute("data-portrait-active", "true");
    node.style.setProperty(
      "--portrait-x",
      String(Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2))),
    );
    node.style.setProperty(
      "--portrait-y",
      String(Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2))),
    );
  };

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (query.matches) resetPortrait();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const id = setInterval(() => setStatus((s) => (s + 1) % STATUSES.length), 3200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const els = root?.querySelectorAll(".min-reveal");
    if (!root || !els) return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    // Sections are visible in the server-rendered state. Only now that JS
    // has initialized do we opt into the hidden pre-reveal state, so a
    // no-JS or failed-hydration page never hides content.
    root.classList.add("min-js");
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-in"));
      return () => root.classList.remove("min-js");
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("min-js");
    };
  }, []);

  const count = committed.filter(Boolean).length;
  const toggle = (i: number) => {
    if (paid) return;
    setCommitted((c) => c.map((v, j) => (j === i ? !v : v)));
  };

  return (
    <div className="min" ref={rootRef}>
      <section className="min-hero" aria-label="Introduction">
        <span className="min-commit-layer" aria-hidden="true">
          COMMIT
        </span>
        <p className="min-status" aria-live="polite">
          <span className="min-dot is-filled" aria-hidden="true" />
          {now ? `${now} · ` : ""}
          {STATUSES[status]}
        </p>
        <div
          className="min-portrait-frame"
          data-portrait-frame
          ref={portraitRef}
          onPointerMove={onPortraitMove}
          onPointerLeave={resetPortrait}
        >
          <Image
            className="min-portrait"
            src="/portrait.webp"
            alt="Portrait of Arinze Okigbo"
            width={160}
            height={160}
            priority
          />
        </div>
        <h1 className="min-name">
          <span>ARINZE</span>
          <span className="min-name-outline">
            OKIGBO<span className="min-period">.</span>
          </span>
        </h1>
        <p className="min-thesis">
          I work on AI, cybersecurity, and entrepreneurship. Control before capability. Commit
          before anyone pays.
        </p>
        <div className="hero-actions">
          <IntentLink href="/projects" className="min-action-primary">
            Explore my work ↗
          </IntentLink>
          <a href={NYC_LIVE_URL} className="min-action">
            <span className="min-dot is-filled" aria-hidden="true" /> nyc-live, live ↗
          </a>
          <IntentLink href="/about" className="min-action">
            A bit about me ↗
          </IntentLink>
        </div>
        <div className="min-cells">
          <div>
            <strong>Splita</strong>
            <span>Co-founder and CEO</span>
          </div>
          <div>
            <strong>Cyera</strong>
            <span>Office of the CISO</span>
          </div>
          <div>
            <strong>NYU</strong>
            <span>Computer Science, 2028</span>
          </div>
        </div>
        <p className="min-scroll" aria-hidden="true">
          Scroll
        </p>
      </section>

      <section className="min-section min-reveal" aria-label="Focus">
        <p className="min-label">
          <span className="min-dot is-filled" aria-hidden="true" /> 01 / Focus
        </p>
        <div className="min-pillars" role="group" aria-label="Three focus areas">
          {PILLARS.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={pillar === i}
              className={pillar === i ? "is-active" : ""}
              onClick={() => setPillar(i)}
              onMouseEnter={() => setPillar(i)}
              onFocus={() => setPillar(i)}
            >
              <span className={`min-ring${pillar === i ? " is-filled" : ""}`} aria-hidden="true" />
              {p.name}
            </button>
          ))}
        </div>
        <p className="min-proof" aria-live="polite">
          {PILLARS[pillar].proof}
        </p>
      </section>

      <section className="min-section min-reveal" aria-label="Splita commit demo">
        <p className="min-label">
          <span className="min-dot is-filled" aria-hidden="true" /> 02 / The idea, playable
        </p>
        <h2 className="min-h2">Everyone commits before anyone pays.</h2>
        <div className="min-card">
          <div className="min-card-head">
            <span>Dinner, four people</span>
            <span>{count} of 4 committed</span>
          </div>
          <div className="min-progress" aria-hidden="true">
            <span style={{ width: `${(count / 4) * 100}%` }} />
          </div>
          <div className="min-people">
            {PEOPLE.map((person, i) => (
              <button
                key={person}
                type="button"
                aria-pressed={committed[i]}
                className={committed[i] ? "is-committed" : ""}
                onClick={() => toggle(i)}
              >
                <span
                  className={`min-ring${committed[i] ? " is-filled" : ""}`}
                  aria-hidden="true"
                />
                {person}
                <small>{committed[i] ? "Committed $60" : "Tap to commit $60"}</small>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="min-pay"
            disabled={count < 4 || paid}
            onClick={() => setPaid(true)}
          >
            {paid
              ? "Paid once, $240"
              : count < 4
                ? "Pay stays locked until all four commit"
                : "Pay $240"}
          </button>
          {paid && (
            <>
              <span className="min-stamp" aria-hidden="true">
                Paid once
              </span>
              <button
                type="button"
                className="min-reset"
                onClick={() => {
                  setPaid(false);
                  setCommitted([false, false, false, false]);
                }}
              >
                Run it again
              </button>
            </>
          )}
        </div>
        <p className="min-note">
          That is Splita. The authorization layer for group spending, so nobody fronts the bill.
        </p>
      </section>

      <section className="min-section min-reveal" aria-label="Selected work">
        <p className="min-label">
          <span className="min-dot is-filled" aria-hidden="true" /> 03 / Selected work
        </p>
        <ul className="min-work">
          {WORK.map((w) => (
            <li key={w.name}>
              <span className="min-year">{w.year}</span>
              <span className="min-thumb">
                <Image src={w.img} alt={w.alt} width={320} height={200} />
              </span>
              <span className="min-work-copy">
                <strong>{w.name}</strong>
                <em>{w.role}</em>
                <span>{w.line}</span>
                {w.href.startsWith("http") ? (
                  <a href={w.href}>{w.link} ↗</a>
                ) : (
                  <IntentLink href={w.href}>{w.link} ↗</IntentLink>
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="min-note">
          Mini projects live under{" "}
          <a href="https://nyclive.arinzeokigbo.com">nyclive.arinzeokigbo.com</a>, starting with the
          nyc-live dashboard.
        </p>
      </section>

      <section className="min-section min-reveal" aria-label="Writing">
        <p className="min-label">
          <span className="min-dot is-filled" aria-hidden="true" /> 04 / Writing
        </p>
        <a
          className="min-feature"
          href="https://arinzeokigbo.substack.com/p/how-do-you-stop-an-ai-agent-you-built"
        >
          <strong>How do you stop an AI agent you built yourself?</strong>
          <span>
            On guardrails, control, and getting agents to production. Substack, Dec 2026 ↗
          </span>
        </a>
        <p className="min-note">
          Topics: AI agents and control, cybersecurity and digital identity, building companies.{" "}
          <IntentLink href="/writing">All writing ↗</IntentLink>
        </p>
      </section>

      <section className="min-section min-reveal" aria-label="Story">
        <p className="min-label">
          <span className="min-dot is-filled" aria-hidden="true" /> 05 / Story
        </p>
        <div className="min-story">
          <p>
            I grew up in Nigeria, moved to the United States in 2021, and founded TechBuzz as a
            teenager. I interned at Ventures Platform in 2018, sprinted at Trinity College, then
            transferred to NYU.
          </p>
          <p>
            The throughline is systems people have to trust: identity, payments, and now AI agents.
          </p>
        </div>
        <div className="min-route" role="img" aria-label="Nigeria to New York City">
          <span className="min-ring" aria-hidden="true" />
          <span className="min-route-line" aria-hidden="true" />
          <span className="min-ring is-filled" aria-hidden="true" />
        </div>
        <p className="min-coords">
          Nigeria 9.08° N, 8.68° E → New York City 40.71° N, 74.01° W · 100m in 10.82s
        </p>
      </section>

      <section className="min-section min-reveal min-contact" id="contact" aria-label="Contact">
        <p className="min-label">
          <span className="min-dot is-filled" aria-hidden="true" /> 06 / Contact
        </p>
        <h2 className="min-h2">Build something worth committing to.</h2>
        <p className="min-links">
          <a href="https://www.linkedin.com/in/arinzeokigbo">LinkedIn ↗</a>
          <a href="https://github.com/arinze-okigbo">GitHub ↗</a>
          <a href="https://arinzeokigbo.substack.com">Substack ↗</a>
          <a href="https://www.instagram.com/arinze.okigbo">Instagram ↗</a>
          <a href="mailto:arinze@splita.co">arinze@splita.co</a>
          <IntentLink href="/contact">Contact ↗</IntentLink>
        </p>
        <p className="min-colophon">
          Hand-built. No analytics, no cookies. Hollow means pending, filled blue means committed.
        </p>
      </section>
    </div>
  );
}
