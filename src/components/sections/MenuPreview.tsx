import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories, menuItems } from "@/data/menu";
import { formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

const previewCategories = categories.slice(0, 4);
const preview = menuItems.filter((i) => ["mini-pancakes", "brownies", "dubai-kunafa-specials", "cold-beverages"].includes(i.category)).slice(0, 8);

export function MenuPreview() {
  return (
    <section className="silk section-pad">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="The menu"
            title="A little something for every craving."
            description="From warm mini pancakes to chilled coco, explore the flavours Bareilly keeps coming back for."
          />
          <Reveal className="md:pb-3">
            <Button href="/menu" variant="secondary" size="sm">
              View Full Menu
            </Button>
          </Reveal>
        </div>

        <Reveal className="mt-11 flex flex-wrap gap-2.5" delay={0.05}>
          {previewCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/menu?category=${c.slug}`}
              className="press inline-flex min-h-[42px] items-center rounded-full border border-espresso/12 bg-soft-white/80 px-5 py-2 text-[11px] font-semibold tracking-[0.16em] text-espresso/75 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md hover:border-gold hover:bg-espresso hover:text-ivory"
            >
              {c.label}
            </Link>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {preview.map((item, i) => (
            <Reveal key={item.id} delay={0.04 * i}>
              <Link href={`/menu/${item.slug}`} className="group block">
                <div className="lux-card overflow-hidden p-2.5">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#2B1A13]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-cocoa/70 uppercase">
                      {categories.find((c) => c.slug === item.category)?.label}
                    </p>
                    <h3 className="mt-2 font-display text-[1.4rem] leading-tight text-espresso transition group-hover:text-cocoa">
                      {item.name}
                    </h3>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    {item.price && (
                      <span className="mt-5 font-display text-lg text-espresso/80">
                        {formatINR(item.price)}
                      </span>
                    )}
                    <ArrowUpRight size={14} className="text-gold opacity-0 transition group-hover:opacity-100" />
                  </div>
                </div>
                <div className="mt-3 h-px w-9 bg-gold/60 transition-all duration-500 group-hover:w-full" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
