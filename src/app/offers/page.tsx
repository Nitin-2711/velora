import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Offers",
  description: "Discover the latest offers and specials from Velora by The Mark Chocolataria, Bareilly.",
  alternates: { canonical: "/offers" },
};

const activeOffers: { title: string; description: string; note: string }[] = [
  // Add verified offers here. Do not publish unconfirmed discounts.
];

export default function OffersPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32">
      <section className="container-shell pb-20 sm:pb-28">
        <p className="eyebrow mb-4">Offers</p>
        <h1 className="max-w-4xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] tracking-[-0.02em] text-espresso">
          A little extra,{" "}
          <span className="text-cocoa italic">on us.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-espresso/72">
          When we have something special to share, you&rsquo;ll find it here. For the latest updates, follow us on Instagram.
        </p>

        {activeOffers.length === 0 ? (
          <div className="mt-14 border border-espresso/10 bg-soft-white p-8 sm:p-12">
            <p className="font-display text-3xl text-espresso">No active offers right now.</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-espresso/68">
              We only publish verified offers here. Check back soon, or follow{" "}
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-cocoa underline decoration-cocoa/30 underline-offset-4">
                {siteConfig.social.instagramHandle}
              </a>{" "}
              for the latest news and seasonal treats.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/menu">Explore Menu</Button>
              <Button href={siteConfig.ordering.swiggy} external data-track="order_online_click" variant="secondary">Order Online</Button>
            </div>
          </div>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {activeOffers.map((offer) => (
              <div key={offer.title} className="border border-espresso/10 bg-soft-white p-8">
                <h2 className="font-display text-3xl text-espresso">{offer.title}</h2>
                <p className="mt-4 text-sm leading-7 text-espresso/70">{offer.description}</p>
                <p className="mt-4 text-xs text-espresso/45">{offer.note}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
