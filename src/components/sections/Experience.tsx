import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function Experience() {
  return (
    <section className="overflow-hidden bg-soft-white section-pad">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-7">
          <div className="pointer-events-none absolute -top-6 -left-6 hidden h-40 w-40 border-t border-l border-gold/45 sm:block" />
          <Reveal>
            <div className="photo-frame relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=85&w=1400&auto=format&fit=crop"
                alt="Warm café atmosphere with coffee and desserts"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent" />
            </div>
          </Reveal>
          <Reveal
            delay={0.15}
            className="absolute -bottom-9 right-2 w-[44%] overflow-hidden rounded-[1.75rem] border-[8px] border-soft-white shadow-[0_28px_70px_-28px_rgba(26,15,11,0.55)] sm:-bottom-11 sm:right-6 lg:-right-9 lg:w-[38%]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.15rem] bg-[#2B1A13]">
              <Image
                src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=85&w=900&auto=format&fit=crop"
                alt="Decadent chocolate brownie dessert"
                fill
                sizes="(max-width: 1024px) 35vw, 20vw"
                className="object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[1.6rem] border border-gold/35" />
          </Reveal>
        </div>

        <div className="pt-10 lg:col-span-5 lg:pl-8 lg:pt-0">
          <SectionHeading
            eyebrow="The Velora experience"
            title="More than dessert. A moment to remember."
            description="Velora was made for the little celebrations — the post-dinner cravings, the catch-ups that run long, and the sweet pauses in an ordinary day. Every plate is an invitation to slow down and savour something beautiful."
          />
          <Reveal delay={0.1}>
            <div className="gold-hairline mt-8" />
            <p className="mt-6 text-[15px] leading-8 text-espresso/72">
              From rich chocolate indulgences to pistachio-kunafa favourites, we bring
              a touch of craft to every craving in the heart of Model Town, Bareilly.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-7">
              <Button href="/experience" variant="primary">
                Our Story
              </Button>
              <div className="border-l border-gold/50 pl-6 text-sm text-espresso/60">
                <span className="block font-display text-3xl text-cocoa">Est. 2019</span>
                <span className="tracking-wide">Bareilly, India</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
