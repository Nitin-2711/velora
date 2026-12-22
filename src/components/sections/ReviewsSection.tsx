import { Star, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function ReviewsSection() {
  return (
    <section className="section-pad bg-[#F3EBDF]">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Loved in Bareilly"
              title="Sweet words, from real guests."
              description="We believe the best stories are told over dessert. See what guests are saying about Velora on Google."
            />
          </div>
          <Reveal className="lg:col-span-5 lg:flex lg:justify-end lg:pb-2" delay={0.1}>
            <a
              href={siteConfig.maps.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-espresso/25 px-6 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-espresso uppercase transition hover:bg-espresso hover:text-ivory"
            >
              Read reviews on Google <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <Reveal className="mt-12 border border-espresso/10 bg-soft-white p-8 sm:p-10" delay={0.1}>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex gap-1 text-gold" aria-label="Rated on Google">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-5 font-display text-2xl leading-snug text-espresso sm:text-3xl">
                &ldquo;A cozy spot for pancakes, brownies, and chocolate treats in Model Town.&rdquo;
              </p>
              <p className="mt-4 text-sm leading-7 text-espresso/60">
                We feature only genuine, publicly available feedback. For the latest reviews and ratings, visit our Google listing.
              </p>
            </div>
            <div className="shrink-0 border-l-0 border-espresso/10 pl-0 md:border-l md:pl-10">
              <p className="font-display text-5xl text-cocoa">Google</p>
              <p className="mt-2 text-sm tracking-wide text-espresso/55">Reviews &amp; ratings</p>
              <a
                href={siteConfig.maps.reviews}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] text-cocoa uppercase transition hover:text-gold"
              >
                View on Google <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
