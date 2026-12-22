import type { Metadata } from "next";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { OpenStatusDark } from "@/components/ui/OpenStatusDark";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Visit Velora by The Mark Chocolataria at 74-A, Model Town, Bareilly. Find directions, opening hours, and contact details.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32">
      <section className="container-shell pb-10 sm:pb-14">
        <p className="eyebrow mb-4">Visit Velora</p>
        <h1 className="max-w-4xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] tracking-[-0.02em] text-espresso">
          Come by for{" "}
          <span className="text-cocoa italic">something sweet.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-espresso/72">
          We&rsquo;re in Model Town, Bareilly — ready when the chocolate craving hits.
        </p>
      </section>

      <section className="container-shell pb-20 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="border border-espresso/10 bg-soft-white p-7 sm:p-10">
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
                <a href={siteConfig.ordering.swiggy} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center border border-espresso bg-espresso px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase transition hover:bg-cocoa">
                  Order on Swiggy
                </a>
                <a href={siteConfig.maps.reviews} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center border border-espresso/25 px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-espresso uppercase transition hover:border-espresso">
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
