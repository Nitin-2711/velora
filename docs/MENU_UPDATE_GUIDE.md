# Menu Update Guide

All menu data lives in `src/data/menu.ts`. No component hardcodes menu names or prices.

## Adding an item

Add an object to `menuItems` with all required fields:

```ts
{
  id: "unique-kebab-id",
  slug: "unique-url-slug",
  name: "Item Name",
  description: "Short, accurate, natural description.",
  category: "brownies", // one of MenuCategory in src/types/index.ts
  price: 199,           // null if unconfirmed; never invent a price
  priceType: "listed-delivery", // or "dine-in" | "unknown"
  image: "/images/menu/item.svg",
  imageAlt: "Accurate description of the photograph",
  dietaryInformation: ["vegetarian"],
  allergens: ["gluten", "dairy"],
  tags: ["chocolatey", "warm"], // drives the Craving Finder
  availability: "available",
  featured: false,
  sourceUrl: "https://...",
  lastVerified: "2026-05-01",
  verificationStatus: "listed", // "verified" | "listed" | "pending"
}
```

## Rules
- Never invent a price, description, dietary claim, or allergen. Use `null` / `[]` for unknown values.
- Add the photograph to `public/images/menu/` before referencing it.
- Craving Finder tags: `chocolatey`, `crunchy`, `cold`, `warm`, `pistachio` (other descriptive tags are fine).
- New category? Add it to `MenuCategory` in `src/types/index.ts` and `categories` in `src/data/menu.ts`.
- Run `npm run test`, `npm run typecheck`, and `npm run build` after editing.
- `npm run test` validates the entire dataset against the Zod schema in `src/lib/schemas.ts`.
- Individual item pages and `sitemap.xml` are generated automatically from `menuItems`.

## Verified vs listed
- `verificationStatus: "verified"` is reserved for details confirmed directly by the owner.
- Public delivery prices use `"listed"` and `priceType: "listed-delivery"`, with an on-page note that in-café prices may vary.
