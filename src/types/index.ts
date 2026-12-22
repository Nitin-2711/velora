export type VerificationStatus = "verified" | "listed" | "pending";

export type MenuCategory =
  | "mini-pancakes"
  | "brownies"
  | "cookies"
  | "dubai-kunafa-specials"
  | "chocolate-desserts"
  | "cold-beverages"
  | "hot-beverages"
  | "refreshers";

export type DietaryTag = "vegetarian" | "eggless" | "contains-nuts";

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: MenuCategory;
  price: number | null;
  priceType: "listed-delivery" | "dine-in" | "unknown";
  image: string;
  imageAlt: string;
  dietaryInformation: DietaryTag[];
  allergens: string[];
  tags: string[];
  availability: "available" | "seasonal" | "unavailable";
  featured: boolean;
  sourceUrl: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
}

export interface CategoryInfo {
  slug: MenuCategory;
  label: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}
