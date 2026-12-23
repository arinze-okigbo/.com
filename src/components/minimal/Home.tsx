"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { IntentLink } from "@/components/hive/IntentLink";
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

const TICKER = [
  ["Splita", "Co-founder and CEO"],
  ["Cyera", "Office of the CISO"],
  ["NYU", "Computer Science, 2028"],
  ["nyc-live", "35 feeds"],
] as const;

const INDEX = [
  ["nyc-live", "#nyc-live"],
  ["Splita", "#splita"],
  ["Selected work", "#work"],
  ["Writing", "#writing"],
  ["Story", "#story"],
  ["Contact", "#contact"],
] as const;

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
    img: "/projects/nyc-live/dashboard-dark.jpg",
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

    // Subtle portrait parallax: one rAF-throttled scroll listener, capped.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        root.style.setProperty("--par", String(Math.min(window.scrollY, 900) * 0.07));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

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
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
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
      {/* 1. Black stage */}
      <section className="min-band min-b-stage min-hero min-reveal" aria-label="Introduction">
        <div className="min-stage-body">
          <div className="min-stage-portrait">
            <Image
              src="/portrait.webp"
              alt="Portrait of Arinze Okigbo"
              width={800}
              height={800}
              sizes="(min-width: 900px) 56vw, 100vw"
              priority
            />
          </div>
          <div className="min-in min-stage-copy">
            <p className="min-mono min-stage-kicker">
              <span className="min-live-dot" aria-hidden="true" />
              New York City · AI, cybersecurity, entrepreneurship
            </p>
            <h1 className="min-name" aria-label="Arinze Okigbo">
              <Line>Arinze</Line> <Line delay={120}>Okigbo</Line>
            </h1>
            <h2 className="min-thesis-line">I build systems people have to trust.</h2>
            <p className="min-thesis">
              AI agents, cybersecurity, and entrepreneurship. I co-founded Splita, where everyone
              commits before anyone pays. I do security engineering in the Office of the CISO at
              Cyera, and I study computer science at NYU.
            </p>
            <p className="min-hero-action">
              <a className="min-cta" href={NYC_LIVE_URL}>
                Open nyc-live <span aria-hidden="true">↗</span>
              </a>
              <IntentLink className="min-quiet-link" href="/projects">
                Selected work
              </IntentLink>
            </p>
          </div>
        </div>
        <div className="min-ticker min-mono">
          <ul className="min-ticker-track">
            {[0, 1].map((copy) =>
              TICKER.map(([a, b]) => (
                <li key={`${copy}-${a}`} aria-hidden={copy === 1 ? "true" : undefined}>
                  <strong>{a}</strong> {b}
                </li>
              )),
            )}
          </ul>
        </div>
        <nav className="min-index-strip" aria-label="Homepage index">
          <ol className="min-in">
            {INDEX.map(([label, href], i) => (
              <li key={label}>
                <a href={href}>
                  <span className="min-mono">{String(i + 1).padStart(2, "0")}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* 2. Paper editorial: masthead, statement, numbered index */}
      <section className="min-band min-section min-b-paper min-reveal" aria-label="Focus" id="focus">
        <div className="min-in min-band-pad">
          <div className="min-masthead min-mono">
            <span>Arinze Okigbo</span>
            <span>AI · Cybersecurity · Entrepreneurship</span>
            <span>New York City</span>
          </div>
          <p className="min-label min-mono">01 / Focus</p>
          <p className="min-statement">
            <Line>The throughline is systems</Line> <Line delay={90}>people have to trust:</Line>{" "}
            <Line delay={180}>identity, payments,</Line> <Line delay={270}>and now AI agents.</Line>
          </p>
          <ol className="min-focus">
            {PILLARS.map((p, i) => (
              <li key={p.name}>
                <span className="min-mono min-focus-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.name}</h3>
                <p>{p.proof}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Apple-light nyc-live product section */}
      <section
        className="min-band min-section min-b-light min-product min-reveal"
        aria-label="nyc-live"
        id="nyc-live"
      >
        <div className="min-in min-band-pad">
          <p className="min-label min-mono min-center">02 / nyc-live</p>
          <h2 className="min-product-h">
            <Line>Live New York City data</Line> <Line delay={90}>for people and AI agents.</Line>
          </h2>
          <p className="min-product-sub">
            Subway, Citi Bike, cameras, 311, and weather, with provenance on every answer.
          </p>
          <p className="min-product-links">
            <a href={NYC_LIVE_URL}>Open nyc-live ↗</a>
            <IntentLink href="/projects">About the project ↗</IntentLink>
          </p>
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
                sizes="(min-width: 1100px) 1100px, 94vw"
              />
            </a>
            <figcaption className="min-mono">nyclive.arinzeokigbo.com</figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Black Splita playable commit demo */}
      <section
        className="min-band min-section min-b-stage min-demo min-reveal"
        aria-label="Splita commit demo"
        id="splita"
      >
        <div className="min-in min-band-pad min-demo-grid">
          <div>
            <p className="min-label min-mono">03 / The idea, playable</p>
            <h2 className="min-demo-h">
              <Line>Everyone</Line> <Line delay={90}>commits</Line> <Line delay={180}>before</Line>{" "}
              <Line delay={270}>anyone pays.</Line>
            </h2>
            <p className="min-note">
              That is Splita. The authorization layer for group spending, so nobody fronts the bill.
            </p>
          </div>
          <div className="min-card">
            <div className="min-card-head min-mono">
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
        </div>
      </section>

      {/* 5. Selected work: motion index rows */}
      <section className="min-band min-section min-b-paper min-reveal" aria-label="Selected work" id="work">
        <div className="min-in min-band-pad">
          <p className="min-label min-mono">04 / Selected work</p>
          <ul className="min-work">
            {WORK.map((w, i) => (
              <li key={w.name}>
                <span className="min-num min-mono">{String(i + 1).padStart(2, "0")}</span>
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
                <span className="min-year">{w.year}</span>
                <span className="min-thumb">
                  <Image src={w.img} alt={w.alt} width={320} height={200} />
                </span>
              </li>
            ))}
          </ul>
          <p className="min-note">
            Mini projects live under{" "}
            <a href="https://nyclive.arinzeokigbo.com">nyclive.arinzeokigbo.com</a>, starting with
            the nyc-live dashboard.
          </p>
        </div>
      </section>

      {/* 6. Writing */}
      <section
        className="min-band min-section min-b-paper min-band-ruled min-reveal"
        aria-label="Writing"
        id="writing"
      >
        <div className="min-in min-band-pad">
          <p className="min-label min-mono">05 / Writing</p>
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
        </div>
      </section>

      {/* 7. Story + contact, back on black */}
      <section className="min-band min-section min-b-stage min-reveal" aria-label="Story" id="story">
        <div className="min-in min-band-pad min-story-grid">
          <div>
            <p className="min-label min-mono">06 / Story</p>
            <h2 className="min-story-h">
              <Line>Nigeria</Line> <Line delay={90}>to New York City.</Line>
            </h2>
          </div>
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
              Nigeria 9.08° N, 8.68° E → New York City 40.71° N, 74.01° W · 100m in 10.82s
            </p>
          </div>
        </div>
      </section>

      <section
        className="min-band min-section min-b-stage min-band-ruled min-contact min-reveal"
        id="contact"
        aria-label="Contact"
      >
        <div className="min-in min-band-pad">
          <p className="min-label min-mono">07 / Contact</p>
          <h2 className="min-h2">Build something worth committing to.</h2>
          <a className="min-mail" href="mailto:arinze@splita.co">
            arinze@splita.co
          </a>
          <p className="min-links">
            <a href="https://www.linkedin.com/in/arinzeokigbo">LinkedIn ↗</a>
            <a href="https://github.com/arinze-okigbo">GitHub ↗</a>
            <a href="https://arinzeokigbo.substack.com">Substack ↗</a>
            <a href="https://www.instagram.com/arinze.okigbo">Instagram ↗</a>
            <IntentLink href="/contact">Contact ↗</IntentLink>
          </p>
          <p className="min-colophon">
            Hand-built. No analytics, no cookies. Hollow means pending, filled blue means committed.
          </p>
        </div>
      </section>
    </div>
  );
}
