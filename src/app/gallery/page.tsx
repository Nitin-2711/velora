import type { Metadata } from "next";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A glimpse of the Velora experience — chocolate desserts, warm moments, and sweet indulgences in Bareilly.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Gallery"
        title={<>A feast for the <span className="italic text-gold-soft">eyes first.</span></>}
        description={<>A glimpse into the world of Velora — where every dessert is made to be savoured. For the latest from our kitchen, follow <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gold-soft underline decoration-gold/40 underline-offset-4">{siteConfig.social.instagramHandle}</a>.</>}
      />
      <section className="silk container-shell py-14 pb-20 sm:py-20 sm:pb-28">
        <GalleryGrid />
      </section>
    </div>
  );
}
