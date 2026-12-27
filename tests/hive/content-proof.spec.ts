import { test, expect } from "@playwright/test";

const projectDestinations = {
  splita: "splita.co",
  "browser-authentication": "queraltinc.com",
  skyview: "github.com/arinze-okigbo/sky-view",
  "nyc-live": "nyclive.arinzeokigbo.com",
  "linkedin-plus": "github.com/arinze-okigbo/linkedin-plus-bookmarklet",
  "campus-bookshelf": "github.com/arinze-okigbo/tindext-v2",
  "homework-chatbot": "github.com/arinze-okigbo/HomeworkAIChatBot",
  "library-management": "github.com/arinze-okigbo/LibraryManagementSystem",
  scanner: "github.com/arinze-okigbo/Scanner",
};

test("project Learn More links take readers to the actual project or company", async ({ page }) => {
  for (const [slug, destination] of Object.entries(projectDestinations)) {
    await page.goto(`/projects/${slug}`);
    await expect(page.getByText("Read the public source", { exact: true })).toHaveCount(0);
    const link = page.getByRole("link", { name: "Learn More", exact: true });
    await expect(link).toBeVisible();
    const target = new URL((await link.getAttribute("href"))!);
    expect(target.protocol).toBe("https:");
    expect(`${target.hostname.replace(/^www\./, "")}${target.pathname.replace(/\/$/, "")}`).toBe(
      destination,
    );
  }
});

test("contact links retain the right public profiles and existing email", async ({ page }) => {
  await page.goto("/contact");
  const destinations = {
    LinkedIn: "https://www.linkedin.com/in/arinzeokigbo",
    GitHub: "https://github.com/arinze-okigbo",
    Substack: "https://arinzeokigbo.substack.com",
    Splita: "https://splita.co",
  };
  for (const [label, target] of Object.entries(destinations)) {
    const link = page.locator("main").getByRole("link", { name: label, exact: true });
    expect((await link.getAttribute("href"))?.replace(/\/$/, "")).toBe(target);
  }
  await expect(page.locator('main a[href="mailto:arinze@splita.co"]').first()).toBeVisible();
});

test("experience logos load beside their company names", async ({ page }) => {
  await page.goto("/work");
  for (const company of ["Splita", "Cyera", "Queralt Inc.", "TechBuzz", "Ventures Platform"]) {
    const entry = page.locator(".min-rows li").filter({ hasText: company }).first();
    const logo = entry.locator(".company-logo img, .glass-photo img").first();
    await logo.scrollIntoViewIfNeeded();
    await expect(logo).toBeVisible();
    await expect
      .poll(() => logo.evaluate((node) => (node as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
  await expect(page.getByText("Previous role", { exact: true }).first()).toBeVisible();
});

test("project evidence loads and scanner input and output remain accessible", async ({
  page,
  request,
}) => {
  for (const slug of ["skyview", "nyc-live", "campus-bookshelf", "homework-chatbot"]) {
    await page.goto(`/projects/${slug}`);
    const image = page.locator(".min-figure img");
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeVisible();
    await expect
      .poll(() => image.evaluate((node) => (node as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    await expect(page.locator(".min-figure figcaption")).not.toBeEmpty();
  }
  await page.goto("/projects/scanner");
  await expect(page.getByRole("region", { name: "Actual scanner output" })).not.toBeEmpty();
  for (const label of ["View input", "Full output"]) {
    const href = await page.getByRole("link", { name: label, exact: true }).getAttribute("href");
    expect(href).toBeTruthy();
    const response = await request.get(href!);
    expect(response.ok()).toBe(true);
    expect((await response.text()).trim().length).toBeGreaterThan(0);
  }
});

test("project index reaches the full collection with keyboard and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects");
  for (const slug of ["splita","nyc-live","skyview","browser-authentication","linkedin-plus","campus-bookshelf","homework-chatbot","library-management","scanner"]) {
    const link = page.locator(`a[href="/projects/${slug}"]`).first();
    await link.focus();
    await expect(link).toBeFocused();
  }
});

test("writing archive exposes posts and working search", async ({ page }) => {
  await page.goto("/writing");
  const essayCount = await page.locator(".essay-card").count();
  expect(essayCount).toBeGreaterThan(0);
  await expect(page.getByRole("status")).toContainText(`${essayCount} of ${essayCount} essays`);
  await page.getByLabel("Search the archive").fill("no-writing-matches-this-phrase");
  await expect(page.getByRole("heading", { name: "No writing matches those filters." })).toBeVisible();
  await expect(page.getByRole("status")).toContainText("0 of");
  await page.getByRole("button", { name: "Show all essays", exact: true }).click();
  expect(await page.locator(".essay-card").count()).toBe(essayCount);
});

test("printed writing archive retains its title", async ({ page }) => {
  await page.goto("/writing");
  expect(await page.locator(".essay-card").count()).toBeGreaterThan(0);
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("heading", { name: "Writing.", exact: true })).toBeVisible();
});

test("every essay keeps long source links within the reading viewport", async ({ page }) => {
  await page.goto("/writing");
  const paths = await page
    .locator(".essay-link")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator("main h1")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
});
