import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function Experience() {
  return (
    <section className="section-pad overflow-hidden bg-soft-white">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-7">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE1D2] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1400&auto=format&fit=crop"
                alt="Warm café atmosphere with coffee and desserts"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal
            delay={0.15}
            className="absolute -bottom-8 right-4 w-[42%] border-[10px] border-soft-white shadow-[0_20px_60px_rgba(33,20,15,0.12)] sm:-bottom-10 sm:right-8 lg:-right-10 lg:w-[38%]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE1D2]">
              <Image
                src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=900&auto=format&fit=crop"
                alt="Decadent chocolate brownie dessert"
                fill
                sizes="(max-width: 1024px) 35vw, 20vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="pt-10 lg:col-span-5 lg:pl-10 lg:pt-0">
          <SectionHeading
            eyebrow="The Velora experience"
            title="More than dessert. A moment to remember."
            description="Velora was made for the little celebrations — the post-dinner cravings, the catch-ups that run long, and the sweet pauses in an ordinary day. Every plate is an invitation to slow down and savour something beautiful."
          />
          <Reveal delay={0.1}>
            <p className="mt-6 text-[15px] leading-8 text-espresso/72">
              From rich chocolate indulgences to pistachio-kunafa favourites, we bring
              a touch of craft to every craving in the heart of Model Town, Bareilly.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button href="/experience" variant="secondary">
                Our Story
              </Button>
              <div className="text-sm text-espresso/60">
                <span className="block font-display text-2xl text-cocoa">Est. 2019</span>
                <span className="tracking-wide">Bareilly, India</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
