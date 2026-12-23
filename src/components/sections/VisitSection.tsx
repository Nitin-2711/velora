import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { MapEmbed } from "@/components/ui/MapEmbed";

export function VisitSection() {
  return (
    <section className="silk section-pad">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Visit Velora"
              title="Drop in. Stay a little longer."
              description="Find us in Model Town, Bareilly — your neighbourhood address for chocolate, coffee, and sweet conversations."
            />

            <Reveal className="cream-panel mt-10 space-y-6 border border-gold/25 p-7 sm:p-9" delay={0.1}>
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-cocoa uppercase">Address</p>
                  <p className="mt-2 text-sm leading-7 text-espresso/75">
                    {siteConfig.address.line1}, {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.postalCode}
                  </p>
                  <a
                    href={siteConfig.maps.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="directions_click"
                    className="mt-3 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] text-cocoa uppercase transition hover:text-gold"
                  >
                    Get directions <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="h-px bg-gold/25" />

              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-cocoa uppercase">Hours</p>
                  <p className="mt-2 text-sm leading-7 text-espresso/75">
                    {siteConfig.hours.display}
                    <br />
                    <span className="text-espresso/55">Monday to Sunday</span>
                  </p>
                </div>
              </div>

              <div className="h-px bg-gold/25" />

              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-cocoa uppercase">Call</p>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    data-track="call_click"
                    className="mt-2 inline-block text-sm leading-7 text-espresso/75 transition hover:text-cocoa"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="h-px bg-gold/25" />

              <div className="flex gap-4">
                <InstagramIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-cocoa uppercase">Instagram</p>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="instagram_click"
                    className="mt-2 inline-block text-sm leading-7 text-espresso/75 transition hover:text-cocoa"
                  >
                    {siteConfig.social.instagramHandle}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="photo-frame relative h-full min-h-[420px] border border-gold/25 p-2">
              <MapEmbed />
              <div className="pointer-events-none absolute inset-4 rounded-[1.35rem] border border-gold/20" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
