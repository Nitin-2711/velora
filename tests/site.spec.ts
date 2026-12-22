import { test, expect } from "@playwright/test";

test("homepage loads and key sections render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /life tastes/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore Our Menu" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /crafted for the craving/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /what are you craving today/i })).toBeVisible();
  await expect(page.getByText("Bareilly, your cravings have an address.")).toBeVisible();
});

test("hero frame and quick actions never overlap content", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(500);

  const overlaps = await page.evaluate(() => {
    const rect = (el: Element | null | undefined) => el?.getBoundingClientRect();
    const hits = (a: DOMRect | undefined, b: DOMRect | undefined) =>
      !!a && !!b && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

    const hero = document.querySelector("#hero");
    const frame = hero?.querySelector(".border.border-gold\\/25");
    const header = document.querySelector("header");
    const bar = document.querySelector('[aria-label="Quick actions"]');
    const cta = [...(hero?.querySelectorAll("a") ?? [])].find((a) => a.textContent?.includes("Explore Our Menu"));
    const addr = [...(hero?.querySelectorAll("p") ?? [])].find((p) => p.textContent?.includes("Near Sabji Mandi"));
    const stripLast = [...(hero?.querySelectorAll(".grid.grid-cols-2 > div") ?? [])].at(-1);
    const discover = hero?.querySelector('a[aria-label="Scroll to content"]');
    const strip = hero?.querySelector(":scope > div.hero-fade.relative.z-10.border-t");

    const issues: string[] = [];
    if (hits(rect(header), rect(frame))) issues.push("header/frame");
    if (hits(rect(cta), rect(bar))) issues.push("cta/mobile-bar");
    if (hits(rect(addr), rect(bar))) issues.push("address/mobile-bar");
    if (hits(rect(stripLast), rect(bar))) issues.push("strip/mobile-bar");
    if (hits(rect(discover), rect(strip))) issues.push("discover/strip");
    return issues;
  });

  expect(overlaps).toEqual([]);
});

test("menu page filters items", async ({ page }) => {
  await page.goto("/menu");
  await expect(page.getByRole("heading", { name: /something sweet/i })).toBeVisible();
  await expect(page.getByText("11 items")).toBeVisible();

  await page.getByRole("button", { name: "Brownies", exact: true }).click();
  await expect(page.getByText("1 item")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Classic Walnut Chocolate Brownie" })).toBeVisible();

  await page.getByPlaceholder("Search for pancakes, brownie, chocolate...").fill("mojito");
  await expect(page.getByText("No treats match that craving.")).toBeVisible();

  await page.getByRole("button", { name: /Reset filters/i }).click();
  await expect(page.getByText("11 items")).toBeVisible();
  await expect(page.getByRole("heading", { name: "OG Velora Mojito" })).toBeVisible();
});

test("menu item page renders", async ({ page }) => {
  await page.goto("/menu/dubai-kunafa-chocolate-brownie");
  await expect(page.getByRole("heading", { name: "Dubai Kunafa Chocolate Brownie" })).toBeVisible();
  await expect(page.getByRole("link", { name: /order on swiggy/i })).toBeVisible();
  await expect(page.getByText(/Listed delivery price/i)).toBeVisible();
});

test("navigation and core pages respond", async ({ page }) => {
  for (const route of ["/experience", "/gallery", "/contact", "/offers", "/privacy-policy", "/terms"]) {
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
  }
});

test("contact page has directions and phone", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { name: /come by for/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "+91 70600 44611" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /get directions/i }).first()).toBeVisible();
});

test("mobile menu opens", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile only");
  await page.goto("/");
  const openBtn = page.getByRole("button", { name: "Open menu" });
  await expect(openBtn).toBeVisible();
  await openBtn.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toBeVisible();
  await expect(page.locator('#mobile-nav').getByRole('link', { name: 'Our Story' })).toBeVisible();
});

test("deep link to menu category applies filter", async ({ page }) => {
  await page.goto("/menu?category=brownies");
  await expect(page.getByText("1 item")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Classic Walnut Chocolate Brownie" })).toBeVisible();
});

test("craving finder switches items", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Something Pistachio" }).click();
  await expect(page.getByRole("heading", { name: "Dubai Pistachio Mini Pancakes" }).first()).toBeVisible();
});
