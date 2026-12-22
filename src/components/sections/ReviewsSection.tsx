import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.23c0-.68-.06-1.34-.18-1.97H12v3.73h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.23c1.89-1.74 2.99-4.31 2.99-7.28Z" />
      <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.61-2.43l-3.23-2.5c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.58A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.41 13.91a6 6 0 0 1 0-3.82V7.51H3.07a10 10 0 0 0 0 8.98l3.34-2.58Z" />
      <path fill="#EA4335" d="M12 5.97c1.47 0 2.8.51 3.84 1.5l2.88-2.88A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.51l3.34 2.58C7.2 7.73 9.4 5.97 12 5.97Z" />
    </svg>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-parchment section-pad">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Loved in Bareilly"
              title="Sweet words, from real guests."
              description="We believe the best stories are told over dessert. See what guests are saying about Velora on Google."
            />
          </div>
          <Reveal className="lg:col-span-5 lg:flex lg:justify-end lg:pb-3" delay={0.1}>
            <Button href={siteConfig.maps.reviews} external variant="primary">
              Read reviews on Google <ArrowUpRight size={14} />
            </Button>
          </Reveal>
        </div>

        <Reveal className="mt-12 cream-panel border border-gold/30 p-8 sm:p-12" delay={0.1}>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-cocoa uppercase">
                Honest feedback only
              </p>
              <p className="mt-5 font-display text-3xl leading-tight text-espresso sm:text-4xl">
                Don&rsquo;t take our word for it —{" "}
                <span className="italic text-cocoa">read what Bareilly says.</span>
              </p>
              <p className="mt-5 text-sm leading-7 text-espresso/65">
                We don&rsquo;t publish unverified quotes or ratings. Head to our Google listing for genuine reviews and the latest guest photos.
              </p>
            </div>
            <div className="shrink-0 border-t border-gold/40 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <GoogleMark />
              <p className="mt-4 font-display text-4xl text-cocoa">Google</p>
              <p className="mt-1 text-sm tracking-wide text-espresso/60">Reviews &amp; ratings</p>
              <a
                href={siteConfig.maps.reviews}
                target="_blank"
                rel="noopener noreferrer"
                data-track="reviews_click"
                className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] text-cocoa uppercase transition hover:text-gold"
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
