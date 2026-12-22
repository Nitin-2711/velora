import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=900&auto=format&fit=crop",
    alt: "Chocolate brownie dessert",
    span: "sm:col-span-2 sm:row-span-2",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop",
    alt: "Chocolate dessert in a cup",
    span: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop",
    alt: "Chocolate cake slice",
    span: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop",
    alt: "Dessert with chocolate drizzle",
    span: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
    alt: "Coffee in a warm café setting",
    span: "",
    aspect: "aspect-[4/5]",
  },
];

export function InstagramSection() {
  return (
    <section className="section-pad bg-ivory">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Follow the craving"
            title="A little sweetness on your feed."
            description="Desserts, moments, and new indulgences from Velora. Come say hello on Instagram."
          />
          <Reveal className="md:pb-2">
            <a
              href={siteConfig.social.instagram}
              data-track="instagram_click"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] text-cocoa uppercase transition hover:text-gold"
            >
              <InstagramIcon width={16} height={16} />
              {siteConfig.social.instagramHandle}
              <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {gallery.map((img, i) => (
            <Reveal key={img.src} delay={0.04 * i} className={img.span}>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden bg-[#EAE1D2]"
                aria-label={`View Velora on Instagram: ${img.alt}`}
              >
                <div className={`relative ${img.aspect} ${img.span ? "sm:h-full" : ""}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-espresso/0 transition duration-300 group-hover:bg-espresso/20" />
                  <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center bg-ivory/90 text-espresso opacity-0 transition duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-espresso/45">
          Images shown are representative dessert photography. Follow {siteConfig.social.instagramHandle} for authentic Velora moments.
        </p>
      </div>
    </section>
  );
}
