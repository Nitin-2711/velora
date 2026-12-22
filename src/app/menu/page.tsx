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
      <div className="bg-ivory">
        <section className="velvet grain relative overflow-hidden pt-32 pb-16 text-ivory sm:pt-40 sm:pb-20">
          <div className="pointer-events-none absolute inset-5 border border-gold/20" />
          <div className="container-shell relative z-10">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <p className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">The Velora Menu</p>
            </div>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.7rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.025em] text-ivory">
              Something sweet,{" "}
              <span className="italic text-gold-soft">for every mood.</span>
            </h1>
            <div className="gold-hairline mt-8 max-w-md" />
            <p className="mt-7 max-w-2xl text-base leading-8 text-ivory/75">
              Explore our selection of chocolate indulgences, pancakes, brownies, and handcrafted beverages.
              Prices shown are based on publicly listed delivery information and may vary at the café.
            </p>
          </div>
        </section>

        <section className="silk container-shell py-14 pb-20 sm:py-20 sm:pb-28">
          <MenuBrowser />
        </section>
      </div>
    </>
  );
}
