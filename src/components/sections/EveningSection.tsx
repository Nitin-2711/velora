import Image from "next/image";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { OpenStatus } from "@/components/ui/OpenStatus";

export function EveningSection() {
  return (
    <section className="relative overflow-hidden bg-espresso text-ivory">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1481391319762-47dff72954d9?q=80&w=1800&auto=format&fit=crop"
          alt="Dark chocolate dessert in warm moody lighting"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-espresso/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/55 to-espresso/30" />
      </div>

      <div className="container-shell relative section-pad">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionHeading
              eyebrow="The evening ritual"
              title="Bareilly, your cravings have an address."
              description="When the day winds down, Velora lights up. Drop in for a chocolate fix, a slow coffee, or a dessert that makes the evening feel like an occasion."
              light
            />
            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4">
              <Button href={siteConfig.maps.directions} external data-track="directions_click" variant="light">
                Get Directions
              </Button>
              <Button href={`tel:${siteConfig.contact.phone}`} external variant="ghost" className="text-ivory/80 hover:text-gold">
                Call {siteConfig.contact.phoneDisplay}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="border border-ivory/15 bg-espresso/35 p-8 backdrop-blur-sm sm:p-10">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-gold uppercase">Visit Velora</p>
            <div className="mt-8 space-y-6">
              <div>
                <p className="text-sm text-ivory/55">Address</p>
                <p className="mt-2 font-display text-2xl leading-snug text-ivory">
                  74-A, Model Town
                </p>
                <p className="mt-1 text-sm leading-7 text-ivory/70">
                  Near Sabji Mandi, Bareilly, Uttar Pradesh 243005
                </p>
              </div>
              <div className="h-px bg-ivory/10" />
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="text-sm text-ivory/55">Open daily</p>
                  <p className="mt-2 font-display text-2xl text-ivory">{siteConfig.hours.display}</p>
                  <p className="mt-1 text-xs text-ivory/45">{siteConfig.hours.note}</p>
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
