import { test, expect } from "@playwright/test";

test("homepage loads and key sections render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /life tastes/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore Our Menu" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /crafted for the craving/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /what are you craving today/i })).toBeVisible();
  await expect(page.getByText("Bareilly, your cravings have an address.")).toBeVisible();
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
