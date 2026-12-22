import { z } from "zod";

export const menuItemSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  price: z.number().positive().nullable(),
  priceType: z.enum(["listed-delivery", "dine-in", "unknown"]),
  image: z.string().min(1),
  imageAlt: z.string().min(1),
  dietaryInformation: z.array(z.enum(["vegetarian", "eggless", "contains-nuts"])),
  allergens: z.array(z.string()),
  tags: z.array(z.string()),
  availability: z.enum(["available", "seasonal", "unavailable"]),
  featured: z.boolean(),
  sourceUrl: z.string().url(),
  lastVerified: z.string().min(1),
  verificationStatus: z.enum(["verified", "listed", "pending"]),
});

export const menuSchema = z.array(menuItemSchema);
