import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { Suspense, type ReactElement } from "react";
import { cleanup, render, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { profileGraph } from "@/lib/seo/profile-ld";
import ContactPage from "./contact/page";
import ProjectPage, { generateMetadata } from "./projects/[slug]/page";

// JsonLd is an async server component (it reads the CSP nonce from request headers), which a
// client render cannot await. A synchronous stand-in emits the same JSON so schema is asserted too.
vi.mock("@/components/seo/JsonLd", async (importActual) => ({
  ...(await importActual<typeof import("@/components/seo/JsonLd")>()),
  JsonLd: ({ data }: { data: Record<string, unknown> }) => (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  ),
}));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("notFound");
  },
  permanentRedirect: () => {
    throw new Error("redirect");
  },
}));

const root = path.resolve(__dirname, "../..");
const TEXT_EXT = /\.(tsx?|css|txt|json|xml|md|svg|webmanifest)$/;
// Built from parts so this file never matches its own searches.
const OPEN_SOURCE = new RegExp(["open[\\s_-]?", "source"].join(""), "i");
const NYC_LIVE = /nyc[\s-]?live|nyclive/i;

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (TEXT_EXT.test(name)) out.push(full);
  }
  return out;
}

/** Every shipped content source: code, copy, llms.txt, JSON-LD, and content snapshots. Tests are excluded. */
const sources = [
  ...walk(path.join(root, "src")),
  ...walk(path.join(root, "public")),
  ...walk(path.join(root, "content")),
].filter((file) => !/\.(test|spec)\.tsx?$/.test(file));

const read = (file: string) => readFileSync(file, "utf8");
const rel = (file: string) => path.relative(root, file);

/** Renders in jsdom and waits for any suspended client islands to resolve. */
async function renderHtml(element: ReactElement) {
  cleanup();
  const { container } = render(<Suspense fallback={null}>{element}</Suspense>);
  await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());
  return container.innerHTML;
}

async function renderProject(slug: string) {
  return renderHtml(await ProjectPage({ params: Promise.resolve({ slug }) }));
}

describe("nyc-live is a private repository with a live platform", () => {
  test("no content source claims nyc-live is open source", () => {
    const offenders = sources.flatMap((file) =>
      read(file)
        .split("\n")
        .filter((line) => NYC_LIVE.test(line) && OPEN_SOURCE.test(line))
        .map((line) => `${rel(file)}: ${line.trim().slice(0, 120)}`),
    );
    expect(offenders).toEqual([]);
  });

  test("no content source links the nyc-live GitHub repository", () => {
    const offenders = sources.filter((file) => /github\.com\/arinze-okigbo\/nyc-live/i.test(read(file)));
    expect(offenders.map(rel)).toEqual([]);
  });

  test("the rendered project page makes no open-source or code-repository claim", async () => {
    const html = await renderProject("nyc-live");
    expect(html).not.toMatch(OPEN_SOURCE);
    expect(html).not.toMatch(/github\.com\/arinze-okigbo\/nyc-live/i);
    expect(html).not.toMatch(/free hosting|hosted for free|codeRepository/i);
  });

  test("llms.txt describes nyc-live as a live platform", () => {
    const text = read(path.join(root, "public/llms.txt"));
    expect(text).not.toMatch(OPEN_SOURCE);
    expect(text).toContain("35 live feeds");
  });
});

describe("/projects/nyc-live", () => {
  test("title metadata is exactly the agreed title", async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: "nyc-live" }) });
    expect(meta.title).toEqual({ absolute: "nyc-live: Live NYC Data for AI Agents" });
    expect(meta.openGraph?.title).toBe("nyc-live: Live NYC Data for AI Agents");
  });

  test("links the dashboard, prompt, live endpoints, MCP server and methodology", async () => {
    const html = await renderProject("nyc-live");
    for (const href of [
      "https://nyclive.arinzeokigbo.com",
      "https://nyclive.arinzeokigbo.com/prompt",
      "https://nyclive.arinzeokigbo.com/api/now",
      "https://nyclive.arinzeokigbo.com/mcp-public",
      "https://nyclive.arinzeokigbo.com/methodology",
    ])
      expect(html).toContain(`href="${href}"`);
    expect(html).toMatch(/markdown and JSON/);
  });

  test("states the product facts and the honest limits", async () => {
    const html = await renderProject("nyc-live");
    expect(html).toContain("35 live feeds");
    expect(html).toContain("Ask NYC");
    expect(html).toContain("multi-turn");
    expect(html).toContain("Use my location");
    expect(html).toContain("34 of the 35 feeds");
    expect(html).toMatch(/DOT traffic speeds have been withheld since December 11/);
    expect(html).toMatch(/sampled estimate/);
    expect(html).toMatch(/one small\s+VM/);
  });
});

describe("Splita never holds funds", () => {
  const BANNED: [string, RegExp][] = [
    ["pooled funds", /pool(ed|s|ing)?\s+(of\s+)?(the\s+)?(funds|money|payments?|shares?)/i],
    ["holds funds", /(?<!never\s)(?<!not\s)\bholds?\s+(the\s+|their\s+|user\s+|customer\s+)?(funds|money)/i],
    ["collects funds", /\bcollect(s|ed|ing)?\s+(the\s+|every\s+|each\s+|everyone.s\s+)?(funds|money|shares?|payments?)/i],
    ["collected up front", /collected\s+up\s*front|\bcollect(s|ing)?\b[^.]{0,40}\bup\s*front/i],
    ["pays first, platform pays vendors", /pays\s+their\s+share\s+first|platform\s+(then\s+)?pays\s+vendors/i],
  ];
  const splitaSources = sources.filter((file) => /splita/i.test(read(file)) && !/substack\.json$/.test(file));

  test.each(BANNED)("no content source says %s", (_label, pattern) => {
    const offenders = splitaSources.filter((file) => {
      const text = read(file);
      return text.split("\n").some((line) => /splita/i.test(line) && pattern.test(line)) || (pattern.test(text) && /splita\/?(?!\.co)/i.test(file));
    });
    expect(offenders.map(rel)).toEqual([]);
  });

  test("llms.txt is commit-first, an authorization layer, and never holds funds", () => {
    const text = read(path.join(root, "public/llms.txt"));
    expect(text).toContain("Everyone commits to their individual share before anyone pays");
    expect(text).toContain("authorization layer");
    expect(text).toContain("Splita never holds funds");
  });

  test("structured data and the Splita project page say it never holds funds", async () => {
    const graph = JSON.stringify(profileGraph);
    expect(graph).toContain("never holds funds");
    expect(graph).toContain("authorization layer");
    const html = await renderProject("splita");
    expect(html).toContain("Splita never holds funds");
    expect(html).toContain("authorization layer");
  });
});

describe("contact page", () => {
  test("links X, and does not link the retired profile", async () => {
    const html = await renderHtml(<ContactPage />);
    expect(html).toContain('href="https://x.com/ArinzeOkigbo"');
    expect(html).not.toMatch(new RegExp(["insta", "gram"].join(""), "i"));
  });
});

describe("known typos", () => {
  test("Vanguard is spelled correctly everywhere", () => {
    const wrong = new RegExp(["Van", "gaurd"].join(""), "i");
    // normalize.ts holds the corrector that rewrites the misspelling, so it must name it.
    const checked = sources.filter((file) => !file.endsWith(path.join("lib", "hive", "normalize.ts")));
    expect(checked.filter((file) => wrong.test(read(file))).map(rel)).toEqual([]);
  });
});
