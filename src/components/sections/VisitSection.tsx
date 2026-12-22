import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { MapEmbed } from "@/components/ui/MapEmbed";

export function VisitSection() {
  return (
    <section className="section-pad bg-soft-white">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Visit Velora"
              title="Drop in. Stay a little longer."
              description="Find us in Model Town, Bareilly — your neighbourhood address for chocolate, coffee, and sweet conversations."
            />

            <Reveal className="mt-10 space-y-6" delay={0.1}>
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-semibold text-espresso">Address</p>
                  <p className="mt-1 text-sm leading-7 text-espresso/70">
                    {siteConfig.address.line1}, {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.postalCode}
                  </p>
                  <a
                    href={siteConfig.maps.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] text-cocoa uppercase transition hover:text-gold"
                  >
                    Get directions <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="h-px bg-espresso/10" />

              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-semibold text-espresso">Hours</p>
                  <p className="mt-1 text-sm leading-7 text-espresso/70">
                    {siteConfig.hours.display}
                    <br />
                    <span className="text-espresso/55">Monday to Sunday</span>
                  </p>
                </div>
              </div>

              <div className="h-px bg-espresso/10" />

              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-semibold text-espresso">Call</p>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="mt-1 inline-block text-sm leading-7 text-espresso/70 transition hover:text-cocoa"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="h-px bg-espresso/10" />

              <div className="flex gap-4">
                <InstagramIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-semibold text-espresso">Instagram</p>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm leading-7 text-espresso/70 transition hover:text-cocoa"
                  >
                    {siteConfig.social.instagramHandle}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <MapEmbed />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
