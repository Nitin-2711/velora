import { Hero } from "@/components/sections/Hero";
import { SignatureIndulgences } from "@/components/sections/SignatureIndulgences";
import { CravingFinder } from "@/components/sections/CravingFinder";
import { Experience } from "@/components/sections/Experience";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { EveningSection } from "@/components/sections/EveningSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { VisitSection } from "@/components/sections/VisitSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { siteConfig } from "@/config/site";

function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DessertShop",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phone,
    image: `${siteConfig.url}/images/brand/og-cover.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "12:00",
        closes: "23:59",
      },
    ],
    servesCuisine: ["Desserts", "Chocolate", "Beverages"],
    priceRange: "₹₹",
    hasMenu: `${siteConfig.url}/menu`,
    sameAs: [siteConfig.social.instagram, siteConfig.ordering.swiggy],
    areaServed: {
      "@type": "City",
      name: "Bareilly",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function Home() {
  return (
    <>
      <LocalBusinessJsonLd />
      <Hero />
      <SignatureIndulgences />
      <CravingFinder />
      <Experience />
      <MenuPreview />
      <EveningSection />
      <ReviewsSection />
      <InstagramSection />
      <VisitSection />
    </>
  );
}
