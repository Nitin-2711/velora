import test from "node:test";
import assert from "node:assert/strict";
import { menuItems, categories } from "../src/data/menu";
import { menuSchema } from "../src/lib/schemas";
import { siteConfig } from "../src/config/site";

test("menu data validates against Zod schema", () => {
  const result = menuSchema.safeParse(menuItems);
  assert.equal(result.success, true, JSON.stringify(result.error?.issues));
});

test("menu slugs unique and belong to known categories", () => {
  const slugs = new Set(menuItems.map((i) => i.slug));
  assert.equal(slugs.size, menuItems.length);
  const known = new Set(categories.map((c) => c.slug));
  for (const item of menuItems) {
    assert.ok(known.has(item.category), `Unknown category ${item.category}`);
  }
});

test("business config matches verified reference", () => {
  assert.equal(siteConfig.contact.phone, "+917060044611");
  assert.equal(siteConfig.maps.placeId, "ChIJI_AzWIsHoDkR7V11vYMAeQM");
  assert.equal(siteConfig.address.postalCode, "243005");
  assert.equal(siteConfig.hours.opens, "12:00");
  assert.equal(siteConfig.hours.closes, "00:00");
  assert.equal(siteConfig.contact.whatsapp, null);
});
