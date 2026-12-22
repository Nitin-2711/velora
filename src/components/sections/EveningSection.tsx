import Image from "next/image";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { OpenStatus } from "@/components/ui/OpenStatus";

export function EveningSection() {
  return (
    <section className="relative overflow-hidden bg-obsidian text-ivory">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1481391319762-47dff72954d9?q=85&w=1800&auto=format&fit=crop"
          alt="Dark chocolate dessert in warm moody lighting"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(17,9,7,0.94)_0%,rgba(26,15,11,0.78)_48%,rgba(26,15,11,0.5)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-obsidian/30" />
      </div>
      <div className="grain absolute inset-0" />
      <div className="pointer-events-none absolute inset-5 border border-gold/20 sm:inset-8" />

      <div className="container-shell relative section-pad">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The evening ritual"
              title="Bareilly, your cravings have an address."
              description="When the day winds down, Velora lights up. Drop in for a chocolate fix, a slow coffee, or a dessert that makes the evening feel like an occasion."
              light
            />
            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4">
              <Button href={siteConfig.maps.directions} external data-track="directions_click" variant="gold">
                Get Directions
              </Button>
              <Button href={`tel:${siteConfig.contact.phone}`} external variant="light">
                Call {siteConfig.contact.phoneDisplay}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="border border-gold/35 bg-espresso/65 p-8 backdrop-blur-md sm:p-10">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <p className="text-[11px] font-semibold tracking-[0.28em] text-gold uppercase">Visit Velora</p>
            </div>
            <div className="gold-hairline mt-6" />
            <div className="mt-8 space-y-7">
              <div>
                <p className="text-xs tracking-[0.2em] text-ivory/55 uppercase">Address</p>
                <p className="mt-3 font-display text-3xl leading-tight text-ivory">
                  74-A, <span className="italic text-gold-soft">Model Town</span>
                </p>
                <p className="mt-2 text-sm leading-7 text-ivory/72">
                  Near Sabji Mandi, Bareilly, Uttar Pradesh 243005
                </p>
              </div>
              <div className="h-px bg-gold/20" />
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="text-xs tracking-[0.2em] text-ivory/55 uppercase">Open daily</p>
                  <p className="mt-2 font-display text-2xl text-ivory">{siteConfig.hours.display}</p>
                  <p className="mt-1 text-xs text-ivory/50">{siteConfig.hours.note}</p>
                </div>
                <OpenStatus />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
