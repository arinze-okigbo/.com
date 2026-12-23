import { expect, test } from "@playwright/test";

for (const route of ["/", "/about"]) {
  test(`${route} presents the real portrait immediately with stable responsive geometry`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route, { waitUntil: "networkidle" });
    const portrait = page
      .getByRole("img", { name: "Portrait of Arinze Okigbo", exact: true })
      .first();
    await expect(portrait).toBeVisible();
    await expect
      .poll(() => portrait.evaluate((image) => (image as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    const box = await portrait.boundingBox();
    expect(box).not.toBeNull();
    const viewport = page.viewportSize()!;
    if (route === "/") {
      // B Apple Light glass home: a round portrait in a glass ring above the name.
      expect(box!.width).toBeGreaterThanOrEqual(64);
      expect(box!.width).toBeLessThanOrEqual(120);
      expect(Math.abs(box!.width - box!.height)).toBeLessThan(1);
      await expect(page.locator(".min-id")).toContainText("Arinze Okigbo");
      expect(box!.y).toBeLessThan(viewport.height - 80);
    } else {
      // /about: a large portrait, deliberately not the small home avatar.
      expect(box!.width).toBeGreaterThan(56);
      expect(box!.height).toBeGreaterThan(56);
      expect(box!.width).toBeLessThanOrEqual(viewport.width);
    }
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1);
    expect(await portrait.getAttribute("src")).toContain("portrait");
    const imageStyle = await portrait.evaluate((image) => {
      const style = getComputedStyle(image);
      return { opacity: style.opacity, filter: style.filter };
    });
    expect(Number(imageStyle.opacity)).toBe(1);
    expect(imageStyle.filter).not.toContain("blur");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}

test("portrait and primary navigation remain available without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const portrait = page
      .getByRole("img", { name: "Portrait of Arinze Okigbo", exact: true })
      .first();
    await expect(portrait).toBeVisible();
    await expect
      .poll(() => portrait.evaluate((image) => (image as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('main a[href="/projects"]').first()).toBeVisible();
    await expect(page.locator('a[href="mailto:arinze@splita.co"]').first()).toBeVisible();
  } finally {
    await context.close();
  }
});

test("portrait is a static round photograph in a glass ring, not a tilting avatar", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop composition check.");
  await page.goto("/", { waitUntil: "networkidle" });
  const image = page.getByRole("img", { name: "Portrait of Arinze Okigbo", exact: true }).first();
  await expect(image).toBeVisible();
  const box = await image.boundingBox();
  expect(box).not.toBeNull();
  // Glass home contract: a round portrait (square box, 50% radius) in a static ring, no tilt.
  expect(Math.abs(box!.height - box!.width)).toBeLessThan(1);
  const style = await image.evaluate((el) => {
    const s = getComputedStyle(el);
    return { radius: s.borderTopLeftRadius, transform: s.transform };
  });
  expect(parseFloat(style.radius)).toBeGreaterThanOrEqual(box!.width / 2 - 1);
  expect(style.transform).toBe("none");
  await image.hover();
  expect(await image.evaluate((el) => getComputedStyle(el).transform)).toBe("none");
  await expect(page.locator("[data-portrait-frame]")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
