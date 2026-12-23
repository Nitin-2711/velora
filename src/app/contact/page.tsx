import type { Metadata } from "next";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { OpenStatusDark } from "@/components/ui/OpenStatusDark";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Visit Velora by The Mark Chocolataria at 74-A, Model Town, Bareilly. Find directions, opening hours, and contact details.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-ivory">
      <PageHero
        eyebrow="Visit Velora"
        title={<>Come by for <span className="italic text-gold-soft">something sweet.</span></>}
        description="We’re in Model Town, Bareilly — ready when the chocolate craving hits."
      />

      <section className="silk container-shell py-14 pb-20 sm:py-20 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="cream-panel border border-gold/30 p-7 sm:p-10">
              <div className="space-y-7">
                <div className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-semibold text-espresso">Address</p>
                    <p className="mt-2 text-sm leading-7 text-espresso/70">{siteConfig.address.full}</p>
                    <a href={siteConfig.maps.directions} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] text-cocoa uppercase hover:text-gold">
                      Get directions <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
                <div className="h-px bg-espresso/10" />
                <div className="flex gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-semibold text-espresso">Hours</p>
                    <p className="mt-2 text-sm leading-7 text-espresso/70">{siteConfig.hours.display}<br /><span className="text-espresso/55">Monday to Sunday</span></p>
                    <p className="mt-3 text-xs text-espresso/45">{siteConfig.hours.note}</p>
                    <div className="mt-4"><OpenStatusDark /></div>
                  </div>
                </div>
                <div className="h-px bg-espresso/10" />
                <div className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-semibold text-espresso">Call</p>
                    <a href={`tel:${siteConfig.contact.phone}`} className="mt-2 inline-block text-sm text-espresso/70 hover:text-cocoa">{siteConfig.contact.phoneDisplay}</a>
                  </div>
                </div>
                <div className="h-px bg-espresso/10" />
                <div className="flex gap-4">
                  <InstagramIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-semibold text-espresso">Instagram</p>
                    <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-espresso/70 hover:text-cocoa">{siteConfig.social.instagramHandle}</a>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a href={siteConfig.ordering.swiggy} target="_blank" rel="noopener noreferrer" className="press inline-flex min-h-[48px] items-center justify-center rounded-full border border-espresso bg-espresso px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_36px_-22px_rgba(26,15,11,0.7)] hover:bg-cocoa hover:border-gold">
                  Order on Swiggy
                </a>
                <a href={siteConfig.maps.reviews} target="_blank" rel="noopener noreferrer" className="press inline-flex min-h-[48px] items-center justify-center rounded-full border border-espresso/20 bg-soft-white/70 px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-espresso uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md hover:border-gold hover:bg-espresso hover:text-ivory">
                  Google Reviews
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal className="min-h-[420px] lg:col-span-7" delay={0.1}>
            <MapEmbed />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
