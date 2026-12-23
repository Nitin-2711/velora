import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=85&w=900&auto=format&fit=crop",
    alt: "Chocolate brownie dessert",
    span: "sm:col-span-2 sm:row-span-2",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=85&w=800&auto=format&fit=crop",
    alt: "Chocolate dessert in a cup",
    span: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=85&w=800&auto=format&fit=crop",
    alt: "Chocolate cake slice",
    span: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=85&w=800&auto=format&fit=crop",
    alt: "Dessert with chocolate drizzle",
    span: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=85&w=800&auto=format&fit=crop",
    alt: "Coffee in a warm café setting",
    span: "",
    aspect: "aspect-[4/5]",
  },
];

export function InstagramSection() {
  return (
    <section className="bg-espresso text-ivory section-pad">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Follow the craving"
            title="A little sweetness on your feed."
            description="Desserts, moments, and new indulgences from Velora. Come say hello on Instagram."
            light
          />
          <Reveal className="md:pb-3">
            <a
              href={siteConfig.social.instagram}
              data-track="instagram_click"
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-6 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-gold-soft uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-gold hover:bg-gold hover:text-espresso"
            >
              <InstagramIcon width={16} height={16} />
              {siteConfig.social.instagramHandle}
              <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <div className="gold-hairline mt-12" />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {gallery.map((img, i) => (
            <Reveal key={img.src} delay={0.04 * i} className={img.span}>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-[1.5rem] border border-gold/20 bg-[#2B1A13] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_50px_-30px_rgba(0,0,0,0.8)]"
                aria-label={`View Velora on Instagram: ${img.alt}`}
              >
                <div className={`relative ${img.aspect} ${img.span ? "sm:h-full" : ""}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-espresso/10 transition duration-500 group-hover:bg-espresso/35" />
                  <div className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-espresso/65 text-gold-soft opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition duration-500 group-hover:opacity-100">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-7 text-xs text-ivory/45">
          Images shown are representative dessert photography. Follow {siteConfig.social.instagramHandle} for authentic Velora moments.
        </p>
      </div>
    </section>
  );
}
