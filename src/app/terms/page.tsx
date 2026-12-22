import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Website terms for Velora by The Mark Chocolataria.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32">
      <article className="container-shell max-w-3xl pb-20 sm:pb-28">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="font-display text-5xl leading-tight text-espresso">Terms of Use</h1>
        <p className="mt-4 text-sm text-espresso/55">Last updated: May 2026</p>

        <div className="mt-10 space-y-8 text-[15px] leading-8 text-espresso/75">
          <section>
            <h2 className="font-display text-2xl text-espresso">About this website</h2>
            <p className="mt-3">
              This website provides general information about {siteConfig.name}, including menu highlights, location, and contact details.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-espresso">Menu and pricing</h2>
            <p className="mt-3">
              Menu items, availability, and prices are subject to change. Prices displayed on this website may be based on publicly listed delivery information and may differ from in-café prices. Please confirm directly with the café or the relevant ordering platform.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-espresso">Orders</h2>
            <p className="mt-3">
              Online orders are fulfilled through third-party platforms such as Swiggy where available. This website does not process payments or accept direct online orders unless explicitly stated.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-espresso">Accuracy</h2>
            <p className="mt-3">
              We aim to keep information accurate and up to date, but we cannot guarantee completeness at all times. Business hours, offers, and menu details may change.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-espresso">Contact</h2>
            <p className="mt-3">
              {siteConfig.name}, {siteConfig.address.full}. Phone: <a href={`tel:${siteConfig.contact.phone}`} className="text-cocoa underline decoration-cocoa/30 underline-offset-4">{siteConfig.contact.phoneDisplay}</a>.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
