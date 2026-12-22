import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Velora's dessert and beverage menu — mini pancakes, brownies, Dubai kunafa specials, cookies, chocolate treats, coffee, and refreshers in Bareilly.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "Velora Menu | Desserts & Indulgences in Bareilly",
    description:
      "Browse Velora's menu of chocolate desserts, mini pancakes, brownies, and beverages in Model Town, Bareilly.",
    url: "/menu",
  },
};

function MenuJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Velora Menu",
    url: `${siteConfig.url}/menu`,
    inLanguage: "en-IN",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}

export default function MenuPage() {
  return (
    <>
      <MenuJsonLd />
      <div className="bg-ivory">
        <PageHero
          eyebrow="The Velora Menu"
          title={<>Something sweet, <span className="italic text-gold-soft">for every mood.</span></>}
          description="Explore our selection of chocolate indulgences, pancakes, brownies, and handcrafted beverages. Prices shown are based on publicly listed delivery information and may vary at the café."
        />

        <section className="silk container-shell py-14 pb-20 sm:py-20 sm:pb-28">
          <MenuBrowser />
        </section>
      </div>
    </>
  );
}
