import type { Metadata } from "next";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A glimpse of the Velora experience — chocolate desserts, warm moments, and sweet indulgences in Bareilly.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32">
      <section className="container-shell pb-10 sm:pb-14">
        <p className="eyebrow mb-4">Gallery</p>
        <h1 className="max-w-4xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] tracking-[-0.02em] text-espresso">
          A feast for the{" "}
          <span className="text-cocoa italic">eyes first.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-espresso/72">
          A glimpse into the world of Velora — where every dessert is made to be savoured.
          For the latest from our kitchen, follow <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-cocoa underline decoration-cocoa/30 underline-offset-4">{siteConfig.social.instagramHandle}</a>.
        </p>
      </section>
      <section className="container-shell pb-20 sm:pb-28">
        <GalleryGrid />
      </section>
    </div>
  );
}
