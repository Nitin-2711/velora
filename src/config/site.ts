export const siteConfig = {
  name: "VELORA By The Mark Chocolataria",
  shortName: "VELORA",
  tagline: "By The Mark Chocolataria",
  headline: "Life tastes better here.",
  subheadline: "Discover a little more sweetness in Bareilly.",
  description:
    "Velora by The Mark Chocolataria is a premium dessert destination in Model Town, Bareilly, serving chocolate desserts, mini pancakes, brownies, and handcrafted indulgences.",
  url: "https://velora-bareilly.vercel.app", // TODO: replace with confirmed production domain
  locale: "en_IN",
  currency: "INR",
  timezone: "Asia/Kolkata",
  address: {
    line1: "74-A, Model Town",
    line2: "Near Sabji Mandi",
    city: "Bareilly",
    state: "Uttar Pradesh",
    postalCode: "243005",
    country: "IN",
    countryName: "India",
    full: "74-A, Model Town, Near Sabji Mandi, Bareilly, Uttar Pradesh 243005, India",
  },
  geo: {
    // Approximate for Model Town Bareilly; replace with verified coordinates if available
    latitude: 28.367,
    longitude: 79.4304,
  },
  contact: {
    phone: "+917060044611",
    phoneDisplay: "+91 70600 44611",
    // WhatsApp number pending owner confirmation; set to null to hide
    whatsapp: null as string | null,
    email: null as string | null,
  },
  hours: {
    display: "12:00 PM – 12:00 AM",
    opens: "12:00",
    closes: "00:00", // midnight
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const,
    note: "Hours as listed publicly. Holiday hours may vary.",
  },
  social: {
    instagram: "https://www.instagram.com/velora_bareilly/",
    instagramHandle: "@velora_bareilly",
  },
  ordering: {
    swiggy:
      "https://www.swiggy.com/city/bareilly/the-mark-chocolataria-dd-puram-rest1385038",
    zomato: null as string | null, // no verified Velora (Model Town) Zomato listing
  },
  maps: {
    placeId: "ChIJI_AzWIsHoDkR7V11vYMAeQM",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=VELORA+By+The+Mark+Chocolataria+Bareilly&destination_place_id=ChIJI_AzWIsHoDkR7V11vYMAeQM",
    embedQuery:
      "https://www.google.com/maps?q=VELORA+By+The+Mark+Chocolataria+Bareilly&query_place_id=ChIJI_AzWIsHoDkR7V11vYMAeQM&output=embed",
    reviews:
      "https://www.google.com/maps/place/?q=place_id:ChIJI_AzWIsHoDkR7V11vYMAeQM",
  },
  established: 2019,
} as const;

export type SiteConfig = typeof siteConfig;
