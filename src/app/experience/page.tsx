import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the Velora experience — a premium dessert destination in Model Town, Bareilly, crafted for chocolate lovers and sweet moments.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32">
      <section className="container-shell pb-14 sm:pb-20">
        <p className="eyebrow mb-4">Our story</p>
        <h1 className="max-w-4xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] tracking-[-0.02em] text-espresso">
          Made for moments that{" "}
          <span className="text-cocoa italic">taste like joy.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-espresso/72">
          Velora by The Mark Chocolataria is Bareilly&rsquo;s place for rich chocolate,
          beautiful desserts, and the kind of evenings that deserve something a little indulgent.
        </p>
      </section>

      <section className="container-shell pb-16">
        <Reveal>
          <div className="relative aspect-[16/9] overflow-hidden bg-[#EAE1D2] sm:aspect-[21/9]">
            <Image
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1800&auto=format&fit=crop"
              alt="Warm café atmosphere with coffee"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 to-transparent" />
          </div>
        </Reveal>
      </section>

      <section className="section-pad bg-soft-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="The art of indulgence"
            title="A dessert destination, not just a stop."
            description="At Velora, we believe dessert should feel like more than an afterthought. It’s a reason to meet, to celebrate, to pause, and to treat yourself well."
          />
          <Reveal className="flex items-center">
            <div className="space-y-6 text-[15px] leading-8 text-espresso/72">
              <p>
                Born in Bareilly, Velora brings together rich chocolate, playful creations,
                and comforting flavours — from mini pancakes and fudgy brownies to
                pistachio-kunafa specials and chilled coco.
              </p>
              <p>
                Whether you&rsquo;re stopping by after a long day, catching up with your favourite
                people, or simply following a chocolate craving, Velora is here to make the moment
                a little sweeter.
              </p>
              <p className="font-display text-2xl text-cocoa">
                Come for the chocolate. Stay for the moment.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What we love making"
            title="Crafted cravings."
            align="center"
            description="A few of the things that make Velora, Velora."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { title: "Chocolate, done right", text: "Deep, rich, and comforting — the kind of chocolate that makes you close your eyes for a second.", image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?q=80&w=900&auto=format&fit=crop", alt: "Dark chocolate dessert" },
              { title: "The viral favourites", text: "Dubai-inspired pistachio and kunafa creations, layered with texture, crunch, and indulgence.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=900&auto=format&fit=crop", alt: "Chocolate brownie dessert" },
              { title: "Sips worth slowing down for", text: "From cold coco to hot chocolate, our drinks are made to pair perfectly with a sweet pause.", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=900&auto=format&fit=crop", alt: "Hot chocolate drink" },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE1D2]">
                    <Image src={card.image} alt={card.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-espresso">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-espresso/68">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso py-16 text-ivory sm:py-20">
        <div className="container-shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-gold">Visit us</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Your evening just got sweeter.</h2>
            <p className="mt-4 text-ivory/68">{siteConfig.address.full}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button href="/menu" variant="light">Explore Menu</Button>
            <Button href={siteConfig.maps.directions} external data-track="directions_click" variant="ghost" className="text-ivory/80 hover:text-gold">Get Directions →</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
