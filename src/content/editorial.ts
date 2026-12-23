/** Presentation copy grounded in the existing public site and linked public artifacts.
 * Research provenance lives in hive/research; product diagrams are explanatory illustrations.
 */
export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  problem: string;
  build: string;
  lesson: string;
  stack: string[];
  url: string;
  source: string;
  visual: "splita" | "auth" | "globe" | "hive";
};
export const projects: Project[] = [
  {
    slug: "splita",
    name: "Splita",
    eyebrow: "FINTECH / COMPANY",
    description: "A better beginning for group payments.",
    problem:
      "Organizing a group purchase means coordinating people and money. Splita puts commitment before the purchase.",
    build:
      "Everyone commits to their share before anyone pays. Splita is the authorization layer: each person authorizes their own share, and the merchant is paid only once the whole group has committed. Splita never holds funds. I lead vision, product strategy, user research, product development, branding, and partnerships.",
    lesson:
      "The product model starts with a clear sequence: everyone commits, then the group pays together.",
    stack: ["Group payments", "Product strategy", "User research"],
    url: "https://splita.co",
    source:
      "https://github.com/arinze-okigbo/.com/blob/6b54d77964f50c9f16d23d09daa3f14f4e415161/hive/research/current-site.json",
    visual: "splita",
  },
  {
    slug: "browser-authentication",
    name: "Browser-native identity",
    eyebrow: "SECURITY / RESEARCH",
    description: "Making passwordless authentication work across the browser boundary.",
    problem:
      "Browser-based certificate authentication crosses browsers, identity providers, and device credentials.",
    build:
      "At Queralt, I analyzed integration pathways across Microsoft Entra ID CBA, Windows Hello, Microsoft Graph, and WebAuthn/FIDO2. I mapped credential enrollment and passwordless login journeys for Chrome and Edge on Windows and macOS.",
    lesson:
      "The work connects protocol behavior to the enrollment, activation, and authentication journeys people actually use.",
    stack: ["FIDO2 / WebAuthn", "PKI", "Microsoft Entra ID", "Windows Hello"],
    url: "https://www.queraltinc.com",
    source:
      "https://github.com/arinze-okigbo/.com/blob/6b54d77964f50c9f16d23d09daa3f14f4e415161/hive/research/current-site.json",
    visual: "auth",
  },
  {
    slug: "skyview",
    name: "SkyView",
    eyebrow: "GEOSPATIAL / OPEN SOURCE",
    description: "The world, with another layer of context.",
    problem:
      "Flight traffic, airports, landmarks, and environmental feeds make more sense when they share a spatial frame.",
    build:
      "A browser-based 3D globe built with Vite and Cesium over Google Photorealistic 3D Tiles. It layers flight traffic, airports, landmarks, and optional weather and satellite feeds.",
    lesson:
      "The globe gives separate data layers a common interface. The public repository documents the implementation.",
    stack: ["Vite", "Cesium", "3D Tiles", "Live data"],
    url: "https://github.com/arinze-okigbo/sky-view",
    source: "https://github.com/arinze-okigbo/sky-view",
    visual: "globe",
  },
];
export const experience = [
  {
    org: "Splita",
    role: "Co-founder & CEO",
    period: "2025 —",
    body: "Building a commit-first group payments platform. Product vision, user research, development, branding, and partnerships.",
    href: "https://splita.co",
  },
  {
    org: "Queralt Inc.",
    role: "Browser authentication research (previous role)",
    period: "Previous role",
    body: "Browser-based certificate authentication. Integration pathways across FIDO2, PKI, Microsoft Entra ID, and Windows Hello.",
    href: "https://www.queraltinc.com",
  },
  {
    org: "Snorkel AI",
    role: "AI output evaluation",
    period: "",
    body: "Structured validation of AI-generated outputs across DevOps and infrastructure workflows, with feedback on correctness and failure modes.",
    href: "https://snorkel.ai",
  },
  {
    org: "TechBuzz",
    role: "Founder",
    period: "2022 — 2024",
    body: "Built and maintained a technology-and-society media platform, led writers and editorial direction, and ran technical operations.",
    href: null,
  },
];
export const primarySource =
  "https://github.com/arinze-okigbo/.com/blob/6b54d77964f50c9f16d23d09daa3f14f4e415161/hive/research/current-site.json";

// Additional public builds, verified against cached repository READMEs this round.
projects.push(
  {
    slug: "nyc-live",
    name: "nyc-live",
    eyebrow: "CIVIC DATA / LIVE PLATFORM",
    description:
      "Live NYC data for AI agents: 35 live feeds, a map dashboard, a public MCP server and Ask NYC.",
    problem:
      "Transit, camera, bike-share, weather, and civic records arrive through separate public systems, with no single place an AI agent can ask what is happening in New York right now.",
    build:
      "nyc-live is a live platform that normalizes 35 public feeds (subway, Citi Bike, weather, alerts, 311, cameras and more) behind one service layer. People get a map dashboard and Ask NYC, a multi-turn assistant with a Use my location option. AI agents get live markdown and JSON endpoints, a copy-paste prompt, and a public MCP server. It runs on one small VM and uses no paid APIs.",
    lesson:
      "Every answer carries timestamps and sources, and gaps stay visible instead of hidden. Typically 34 of the 35 feeds are fresh. DOT traffic speeds have been withheld since December 11. Crowd density is a sampled estimate, not a count.",
    stack: ["Python", "MCP", "DuckDB", "Live data"],
    url: "https://nyclive.arinzeokigbo.com",
    source: "https://nyclive.arinzeokigbo.com/methodology",
    visual: "globe",
  },
  {
    slug: "linkedin-plus",
    name: "LinkedIn+",
    eyebrow: "BROWSER TOOLING / CONCEPT",
    description: "A documented design for a small, self-contained browser tool.",
    problem: "An in-page tool needs to coexist with the host page’s styles and changing DOM.",
    build:
      "The README proposes a manually triggered JavaScript bookmarklet with a Shadow DOM interface. It describes readable source, a minified distribution, and installation, but the checked public branches contain only the README.",
    lesson:
      "The design discusses selector fragility and browser security restrictions. A runnable implementation and release are not available in the checked repository.",
    stack: ["Bookmarklet design", "Shadow DOM"],
    url: "https://github.com/arinze-okigbo/linkedin-plus-bookmarklet",
    source: "https://github.com/arinze-okigbo/linkedin-plus-bookmarklet",
    visual: "auth",
  },
  {
    slug: "campus-bookshelf",
    name: "Campus Bookshelf",
    eyebrow: "CAMPUS / MARKETPLACE",
    description: "Keeping useful books moving through campus.",
    problem: "Students need a way to buy, sell, and exchange books with other students on campus.",
    build:
      "An early-stage student marketplace for book listings, local discovery, and exchange workflows. The public repository documents the product and its remaining roadmap.",
    lesson:
      "The public roadmap distinguishes planned authentication, messaging, and expanded discovery from the current project.",
    stack: ["TypeScript", "Campus marketplace"],
    url: "https://github.com/arinze-okigbo/tindext-v2",
    source: "https://github.com/arinze-okigbo/tindext-v2",
    visual: "hive",
  },
  {
    slug: "homework-chatbot",
    name: "Homework Chatbot",
    eyebrow: "AI / DEVELOPER TOOLS",
    description: "A study assistant with conversation context.",
    problem: "Study questions need different levels of explanation across different subjects.",
    build:
      "A FastAPI application connects to Gemini for homework assistance. The repository documents subject detection, explanation controls, session memory, and request limits.",
    lesson:
      "The project documents an optional Redis-backed session store and explicit request budgets.",
    stack: ["Python", "FastAPI", "Gemini", "Redis"],
    url: "https://github.com/arinze-okigbo/HomeworkAIChatBot",
    source: "https://github.com/arinze-okigbo/HomeworkAIChatBot",
    visual: "hive",
  },
  {
    slug: "library-management",
    name: "Library Management",
    eyebrow: "JAVA / APPLICATION",
    description: "A desktop library, from catalog to return.",
    problem:
      "A library interface must keep catalog, borrowing history, and availability in agreement.",
    build:
      "A Java Swing application with catalog search, borrowing and returns, user history, and book recommendations. Java serialization persists library data.",
    lesson:
      "The repository separates books, users, library operations, recommendations, and the GUI into distinct classes.",
    stack: ["Java", "Swing", "Serialization"],
    url: "https://github.com/arinze-okigbo/LibraryManagementSystem",
    source: "https://github.com/arinze-okigbo/LibraryManagementSystem",
    visual: "auth",
  },
  {
    slug: "scanner",
    name: "Scanner",
    eyebrow: "C / SYSTEMS",
    description: "A small scanner built around structured input.",
    problem: "Scanning tools turn input into a form that later processing can inspect.",
    build:
      "A C repository with a Makefile-based build and a structured scanning workflow. Its public README describes input analysis and modular organization.",
    lesson:
      "The source and build files are the artifact. The README leaves additional stack details unspecified, so they are omitted here.",
    stack: ["C", "Make"],
    url: "https://github.com/arinze-okigbo/Scanner",
    source: "https://github.com/arinze-okigbo/Scanner",
    visual: "auth",
  },
);
