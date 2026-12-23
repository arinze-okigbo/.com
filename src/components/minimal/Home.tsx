"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { IntentLink } from "@/components/hive/IntentLink";
import { GlassPhoto } from "@/components/glass/GlassPhoto";
import { NYC_LIVE_LABEL, NYC_LIVE_URL } from "@/content/links";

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
    img: "/experience/splita-linkedin.jpg",
    kind: "shot",
    alt: "Splita pitch cover: the Splita logo, the line Everyone commits before anyone pays, and a phone showing a Birthday Lunch group where all three participants have authorized their share",
    caption: "Splita pitch cover",
    href: "https://splita.co",
    link: "splita.co",
  },
  {
    year: "2026 to now",
    name: "Cyera",
    role: "GRC and Security Engineering Intern, Office of the CISO",
    line: "Agentic security and GRC engineering: vendor risk, identity, and control systems for AI agents.",
    img: "/experience/cyera-linkedin.jpg",
    kind: "shot",
    alt: "Cyera summer internship graphic reading Proud to have completed my Cyera Summer Internship, Class of 2026, with the Cyera logo",
    caption: "Cyera summer internship",
    href: "/work",
    link: "Work history",
  },
  {
    year: "2028",
    name: "NYU",
    role: "Computer Science, Class of 2028",
    line: "Transferred from Trinity College. Coursework alongside building Splita and security engineering at Cyera.",
    img: "/experience/nyu-logo.png",
    kind: "logo",
    alt: "NYU short logo",
    caption: "NYU",
    href: "/work",
    link: "Work history",
  },
  {
    year: "2026",
    name: "nyc-live",
    role: "Open source",
    line: "An MCP server that gives agents live New York City data: cameras, subway, Citi Bike, 311, weather, with provenance on every answer.",
    img: "/projects/nyc-live/dashboard-dark.jpg",
    kind: "shot",
    alt: "nyc-live dashboard screenshot: a dark live map of New York City with subway, Citi Bike and camera layers",
    caption: "nyc-live",
    href: NYC_LIVE_URL,
    link: NYC_LIVE_LABEL,
  },
  {
    year: "Previous role",
    name: "Queralt Inc.",
    role: "Cybersecurity Researcher and Software Development Intern",
    line: "Browser-native authentication: FIDO2, PKI, and Microsoft Entra ID. Government-level digital identity work in Senegal and Nigeria.",
    img: "/experience/queralt-linkedin.jpg",
    kind: "shot",
    alt: "Group photo of seven people standing in front of a Senegalese ministry of communication and telecommunications wall, from Arinze Okigbo's previous role at Queralt Inc.",
    caption: "Queralt Inc., previous role",
    href: "/work",
    link: "Work history",
  },
  {
    year: "Project",
    name: "SkyView",
    role: "Builder",
    line: "A live globe of what is moving overhead, built to be played with.",
    img: "/project-media/skyview-globe.jpg",
    kind: "shot",
    alt: "SkyView screenshot: a 3D globe showing live aircraft moving overhead",
    caption: "SkyView",
    href: "/projects",
    link: "All projects",
  },
] as const;

/** Masked line: the inner span slides up out of an overflow-hidden mask. */
function Line({ children, delay = 0 }: { children: string; delay?: number }) {
  return (
    <span className="min-mask">
      <span style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</span>
    </span>
  );
}

export default function Home() {
  const [committed, setCommitted] = useState<boolean[]>([false, false, false, false]);
  const [paid, setPaid] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const els = root?.querySelectorAll(".min-reveal");
    if (!root || !els) return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    // Everything is visible in the server-rendered state. Only once JS has
    // initialized do we opt into the hidden pre-reveal state, so a no-JS or
    // failed-hydration page never hides content.
    root.classList.add("min-js");

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-in"));
    } else {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")),
        { threshold: 0.12 },
      );
      els.forEach((el) => io!.observe(el));
    }
    return () => {
      io?.disconnect();
      root.classList.remove("min-js");
    };
  }, []);

  const count = committed.filter(Boolean).length;
  const toggle = (i: number) => {
    if (paid) return;
    setCommitted((c) => c.map((v, j) => (j === i ? !v : v)));
  };

  return (
    <div className="min min-home" ref={rootRef}>
      {/* 1. Hero: who, what, proof. Light, centered, product frame below. */}
      <section className="min-hero" aria-label="Introduction">
        <div className="min-in min-hero-copy">
          <div className="min-id">
            <span className="min-portrait-ring">
              <Image
                src="/portrait.webp"
                alt="Portrait of Arinze Okigbo"
                width={216}
                height={216}
                sizes="(min-width: 768px) 108px, 84px"
              />
            </span>
            <p className="min-id-text">
              <span className="min-id-name">Arinze Okigbo</span>
              <span className="min-id-place">New York City</span>
            </p>
          </div>
          <h1 className="min-h1">
            <Line>AI, cybersecurity,</Line> <Line delay={90}>entrepreneurship.</Line>
          </h1>
          <ul className="min-roles">
            <li>
              <strong>Splita</strong> Co-founder &amp; CEO
            </li>
            <li>
              <strong>Cyera</strong> GRC &amp; Security Engineering Intern, Office of the CISO
            </li>
            <li>
              <strong>NYU</strong> Computer Science 2028
            </li>
          </ul>
          <p className="min-trust">
            I&rsquo;m a founder and student in New York City. I build systems people have to trust,
            and I would rather show you the working thing than describe it.
          </p>
          <p className="min-route-caption min-mono">
            <span>Nigeria</span>
            <span aria-hidden="true">&rarr;</span>
            <span className="sr-only"> to </span>
            <span>New York City</span>
          </p>
          <p className="min-hero-action">
            <a className="min-cta" href={NYC_LIVE_URL}>
              Open nyc-live
            </a>
            <IntentLink className="min-more" href="/projects">
              Selected work <span aria-hidden="true">&gt;</span>
            </IntentLink>
          </p>
        </div>
        <figure className="min-frame">
          <a
            href={NYC_LIVE_URL}
            aria-label="Live dashboard: open nyc-live, live NYC data for people and agents"
          >
            <Image
              src="/projects/nyc-live/dashboard-dark.jpg"
              alt="nyc-live dashboard: a live map of New York City with subway, Citi Bike, camera, and alert layers"
              width={1680}
              height={940}
              sizes="(min-width: 1280px) 1216px, 94vw"
              priority
            />
          </a>
          <figcaption className="min-mono">
            <span>nyc-live</span>
            <span>Live NYC data for people and AI agents. 35 feeds. {NYC_LIVE_LABEL}</span>
          </figcaption>
        </figure>
      </section>

      {/* 2. Statement: one sentence, three proofs separated by hairlines. */}
      <section className="min-band min-b-white min-section min-reveal" aria-label="Focus" id="focus">
        <div className="min-in min-band-pad">
          <h2 className="min-statement">
            <Line>I build systems people</Line> <Line delay={90}>have to trust.</Line>
          </h2>
          <ul className="min-focus">
            {PILLARS.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.proof}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. The one dark screen: Splita, playable. */}
      <section
        className="min-band min-b-dark min-section min-demo min-reveal"
        aria-label="Splita commit demo"
        id="splita"
      >
        <div className="min-in min-band-pad min-demo-grid">
          <div>
            <h2 className="min-demo-h">
              <Line>Everyone commits</Line> <Line delay={90}>before anyone pays.</Line>
            </h2>
            <p className="min-demo-sub">
              That is Splita, the authorization layer for group spending. Nobody fronts the bill,
              and Splita never holds funds. Try it.
            </p>
          </div>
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
            )}
          </div>
        </div>
      </section>

      {/* 4. Selected work */}
      <section className="min-band min-section min-reveal" aria-label="Selected work" id="work">
        <div className="min-in min-band-pad">
          <h2 className="min-h2">
            <Line>Selected work.</Line>
          </h2>
          <ul className="min-work">
            {WORK.map((w) => (
              <li key={w.name}>
                <span className="min-work-copy">
                  <span className="min-year">{w.year}</span>
                  <strong>{w.name}</strong>
                  <em>{w.role}</em>
                  <span>{w.line}</span>
                  {w.href.startsWith("http") ? (
                    <a href={w.href}>
                      {w.link} <span aria-hidden="true">&gt;</span>
                    </a>
                  ) : (
                    <IntentLink href={w.href}>
                      {w.link} <span aria-hidden="true">&gt;</span>
                    </IntentLink>
                  )}
                </span>
                <GlassPhoto
                  src={w.img}
                  alt={w.alt}
                  caption={w.caption}
                  kind={w.kind}
                  sizes="(min-width: 961px) 416px, (min-width: 480px) 448px, 94vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Writing */}
      <section
        className="min-band min-b-white min-section min-reveal"
        aria-label="Writing"
        id="writing"
      >
        <div className="min-in min-band-pad min-writing">
          <h2 className="min-h2">
            <Line>Writing.</Line>
          </h2>
          <a
            className="min-feature"
            href="https://arinzeokigbo.substack.com/p/how-do-you-stop-an-ai-agent-you-built"
          >
            <strong>How do you stop an AI agent you built yourself?</strong>
            <span>On guardrails, control, and getting agents to production. Substack, Dec 2026</span>
          </a>
          <p className="min-note">
            AI agents and control, cybersecurity and digital identity, building companies.{" "}
            <IntentLink href="/writing">
              All writing <span aria-hidden="true">&gt;</span>
            </IntentLink>
          </p>
        </div>
      </section>

      {/* 6. Story + contact */}
      <section className="min-band min-section min-reveal" aria-label="Story" id="story">
        <div className="min-in min-band-pad min-story-grid">
          <h2 className="min-story-h">
            <Line>Nigeria</Line> <Line delay={90}>to New York City.</Line>
          </h2>
          <div>
            <div className="min-story">
              <p>
                I grew up in Nigeria, moved to the United States in 2021, and founded TechBuzz as a
                teenager. I interned at Ventures Platform in 2018, sprinted at Trinity College, then
                transferred to NYU.
              </p>
              <p>
                The throughline is systems people have to trust: identity, payments, and now AI
                agents.
              </p>
            </div>
            <div className="min-route" role="img" aria-label="Nigeria to New York City">
              <span className="min-ring" aria-hidden="true" />
              <span className="min-route-line" aria-hidden="true" />
              <span className="min-ring is-filled" aria-hidden="true" />
            </div>
            <p className="min-coords min-mono">
              Nigeria 9.08° N, 8.68° E to New York City 40.71° N, 74.01° W. 100m in 10.82s.
            </p>
          </div>
        </div>
      </section>

      <section
        className="min-band min-b-white min-section min-contact min-reveal"
        id="contact"
        aria-label="Contact"
      >
        <div className="min-in min-band-pad">
          <h2 className="min-h2">Build something worth committing to.</h2>
          <a className="min-mail" href="mailto:arinze@splita.co">
            arinze@splita.co
          </a>
          <p className="min-links">
            <a href="https://www.linkedin.com/in/arinzeokigbo">LinkedIn</a>
            <a href="https://github.com/arinze-okigbo">GitHub</a>
            <a href="https://arinzeokigbo.substack.com">Substack</a>
            <a href="https://x.com/ArinzeOkigbo">X</a>
            <IntentLink href="/contact">Contact</IntentLink>
          </p>
        </div>
      </section>
    </div>
  );
}
