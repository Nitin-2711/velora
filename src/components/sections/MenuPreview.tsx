import Link from "next/link";
import Image from "next/image";
import { categories, menuItems } from "@/data/menu";
import { formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

const previewCategories = categories.slice(0, 4);
const preview = menuItems.filter((i) => ["mini-pancakes", "brownies", "dubai-kunafa-specials", "cold-beverages"].includes(i.category)).slice(0, 8);

export function MenuPreview() {
  return (
    <section className="section-pad bg-ivory">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="The menu"
            title="A little something for every craving."
            description="From warm mini pancakes to chilled coco, explore the flavours Bareilly keeps coming back for."
          />
          <Reveal className="md:pb-2">
            <Button href="/menu" variant="secondary" size="sm">View Full Menu</Button>
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-wrap gap-2" delay={0.05}>
          {previewCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/menu?category=${c.slug}`}
              className="border border-espresso/15 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-espresso/70 uppercase transition hover:border-espresso/40 hover:text-espresso"
            >
              {c.label}
            </Link>
          ))}
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {preview.map((item, i) => (
            <Reveal key={item.id} delay={0.04 * i}>
              <Link href={`/menu/${item.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE1D2]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-cocoa/65 uppercase">
                      {categories.find((c) => c.slug === item.category)?.label}
                    </p>
                    <h3 className="mt-2 font-display text-[1.35rem] leading-tight text-espresso group-hover:text-cocoa transition">
                      {item.name}
                    </h3>
                  </div>
                  {item.price && <span className="mt-5 shrink-0 text-sm text-espresso/70">{formatINR(item.price)}</span>}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
