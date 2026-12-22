import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedItems } from "@/data/menu";
import { formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const items = getFeaturedItems().slice(0, 6);

export function SignatureIndulgences() {
  const [hero, ...rest] = items;
  return (
    <section id="signature" className="silk section-pad">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Signature indulgences"
            title="Crafted for the craving."
            description="A curated selection of Velora favourites — rich, comforting, and made for the kind of moments that deserve something a little special."
          />
          <Reveal className="md:pb-3">
            <Link
              href="/menu"
              className="underline-lux inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-cocoa uppercase transition hover:text-gold"
            >
              View full menu <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-12 lg:gap-9">
          {/* Hero feature */}
          <Reveal className="lg:col-span-7" delay={0.05}>
            <Link href={`/menu/${hero.slug}`} className="group block">
              <div className="photo-frame lux-frame relative">
                <div className="relative aspect-[4/5] sm:aspect-[5/6]">
                  <Image
                    src={hero.image}
                    alt={hero.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-obsidian/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-gold" />
                    <p className="text-[11px] font-semibold tracking-[0.28em] text-gold-soft uppercase">
                      Signature pick
                    </p>
                  </div>
                  <h3 className="mt-4 font-display text-4xl leading-[0.98] text-ivory sm:text-5xl">
                    {hero.name}
                  </h3>
                  <div className="mt-5 flex items-end justify-between gap-4">
                    <p className="max-w-sm text-sm leading-7 text-ivory/78">{hero.description}</p>
                    {hero.price && (
                      <span className="shrink-0 font-display text-3xl text-gold-soft">
                        {formatINR(hero.price)}
                      </span>
                    )}
                  </div>
                  <div className="gold-hairline mt-7" />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Secondary items */}
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-5">
            {rest.slice(0, 4).map((item, i) => (
              <Reveal key={item.id} delay={0.08 * (i + 1)}>
                <Link href={`/menu/${item.slug}`} className="group block">
                  <div className="lux-card overflow-hidden p-2.5">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#2B1A13]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[1.45rem] leading-tight text-espresso transition group-hover:text-cocoa">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-espresso/62 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    {item.price && (
                      <span className="mt-1 shrink-0 font-display text-lg text-cocoa">
                        {formatINR(item.price)}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-full" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-10 text-xs tracking-wide text-espresso/45">
          * Prices shown are based on publicly listed delivery information. In-café prices may vary.
        </p>
      </div>
    </section>
  );
}
