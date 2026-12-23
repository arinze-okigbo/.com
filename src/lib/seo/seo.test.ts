import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { SAME_AS, pageMetadata } from "./page-metadata";
import { profileGraph } from "./profile-ld";
import { breadcrumbLd } from "@/components/seo/JsonLd";

const root = path.resolve(__dirname, "../../..");
// Built from parts so this file does not match its own search.
const BANNED = new RegExp(["insta", "gram"].join(""), "i");
const TEXT_EXT = /\.(tsx?|css|txt|json|xml|md|svg|webmanifest)$/;

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (TEXT_EXT.test(name)) out.push(full);
  }
  return out;
}

describe("social profiles", () => {
  test("the public site never references the retired social profile", () => {
    const offenders = [...walk(path.join(root, "src")), ...walk(path.join(root, "public"))].filter(
      (file) => BANNED.test(readFileSync(file, "utf8")),
    );
    expect(offenders.map((f) => path.relative(root, f))).toEqual([]);
  });

  test("sameAs is exactly LinkedIn, GitHub, X, Substack", () => {
    const person = profileGraph["@graph"].find((node) => node["@type"] === "Person") as
      | Record<string, unknown>
      | undefined;
    expect(person?.sameAs).toEqual([
      "https://www.linkedin.com/in/arinzeokigbo",
      "https://github.com/arinze-okigbo",
      "https://x.com/ArinzeOkigbo",
      "https://arinzeokigbo.substack.com",
    ]);
    expect(SAME_AS).toHaveLength(4);
  });
});

describe("structured data", () => {
  const graph = profileGraph["@graph"];
  const person = graph.find((node) => node["@type"] === "Person") as Record<string, unknown>;

  test("Person carries name parts, home, affiliation and both current roles", () => {
    expect(person.givenName).toBe("Arinze");
    expect(person.familyName).toBe("Okigbo");
    expect(JSON.stringify(person.homeLocation)).toContain("New York");
    expect(JSON.stringify(person.affiliation)).toContain("New York University");
    const occupations = JSON.stringify(person.hasOccupation);
    expect(occupations).toContain("Splita");
    expect(occupations).toContain("Cyera");
    expect(JSON.stringify(person.alumniOf)).not.toContain("New York University");
  });

  test("Queralt is a previous role only and never listed as a current employer", () => {
    expect(JSON.stringify(person.worksFor)).not.toMatch(/queralt/i);
    expect(JSON.stringify(person.hasOccupation)).not.toMatch(/queralt/i);
    expect(String(person.description)).toMatch(/Previously .*Queralt/);
  });

  test("WebSite declares its language and ProfilePage has a static modified date", () => {
    expect(graph.find((n) => n["@type"] === "WebSite")).toMatchObject({ inLanguage: "en-US" });
    const profile = graph.find((n) => n["@type"] === "ProfilePage") as { dateModified: string };
    expect(profile.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test("BreadcrumbList starts at Home and numbers positions", () => {
    const ld = breadcrumbLd([{ name: "Writing", path: "/writing" }]);
    expect(ld.itemListElement.map((i) => [i.position, i.name, i.item])).toEqual([
      [1, "Home", "https://arinzeokigbo.com/"],
      [2, "Writing", "https://arinzeokigbo.com/writing"],
    ]);
  });
});

describe("page metadata", () => {
  test("every route gets a canonical plus matching Open Graph and Twitter fields", () => {
    const meta = pageMetadata({ title: "Work", description: "Work history.", path: "/work" });
    expect(meta.alternates?.canonical).toBe("https://arinzeokigbo.com/work");
    expect(meta.openGraph).toMatchObject({
      url: "https://arinzeokigbo.com/work",
      type: "website",
      title: "Work | Arinze Okigbo",
      description: "Work history.",
    });
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", site: "@ArinzeOkigbo" });
  });

  test("articles declare type article with a published time", () => {
    const meta = pageMetadata({
      title: "Essay",
      description: "d",
      path: "/writing/essay",
      type: "article",
      publishedTime: "2026-12-01T00:00:00Z",
    });
    expect(meta.openGraph).toMatchObject({
      type: "article",
      publishedTime: "2026-12-01T00:00:00Z",
    });
  });
});

describe("llms.txt", () => {
  const text = readFileSync(path.join(root, "public/llms.txt"), "utf8");

  test("summarizes the entity and lists key routes", () => {
    expect(text).toMatch(/^# Arinze Okigbo/);
    for (const route of ["/about", "/work", "/projects", "/writing", "/projects/nyc-live", "/sitemap.xml"])
      expect(text).toContain(`https://arinzeokigbo.com${route}`);
    for (const profile of SAME_AS) expect(text).toContain(profile);
  });

  test("keeps Queralt as a previous role and states current roles", () => {
    expect(text).toContain("Co-founder and CEO of Splita");
    expect(text).toContain("Office of the CISO");
    expect(text).toMatch(/Queralt is a previous role/);
  });
});
