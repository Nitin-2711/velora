import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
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
      <div className="bg-ivory pt-28 sm:pt-32">
        <section className="container-shell pb-10 sm:pb-14">
          <p className="eyebrow mb-4">The Velora Menu</p>
          <h1 className="max-w-4xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] tracking-[-0.02em] text-espresso">
            Something sweet,{" "}
            <span className="text-cocoa italic">for every mood.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-espresso/72">
            Explore our selection of chocolate indulgences, pancakes, brownies, and handcrafted beverages.
            Prices shown are based on publicly listed delivery information and may vary at the café.
          </p>
        </section>

        <section className="container-shell pb-20 sm:pb-28">
          <MenuBrowser />
        </section>
      </div>
    </>
  );
}
