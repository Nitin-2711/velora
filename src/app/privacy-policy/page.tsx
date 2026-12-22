import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Velora by The Mark Chocolataria website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32">
      <article className="container-shell max-w-3xl pb-20 sm:pb-28">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="font-display text-5xl leading-tight text-espresso">Privacy Policy</h1>
        <p className="mt-4 text-sm text-espresso/55">Last updated: May 2026</p>

        <div className="mt-10 space-y-8 text-[15px] leading-8 text-espresso/75">
          <section>
            <h2 className="font-display text-2xl text-espresso">Overview</h2>
            <p className="mt-3">
              This website is operated for {siteConfig.name}, located at {siteConfig.address.full}. We respect your privacy and keep data collection minimal.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-espresso">Information we collect</h2>
            <p className="mt-3">
              This website does not require account creation and does not collect personal information through forms by default. If you contact us by phone, Instagram, or a third-party ordering platform, your information is handled by those services under their own policies.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-espresso">Analytics</h2>
            <p className="mt-3">
              Analytics tools (such as Google Analytics, Meta Pixel, or Vercel Analytics) may be enabled in the future to understand website usage and improve the experience. When enabled, they should be configured in accordance with applicable consent requirements. No analytics are active by default in this codebase.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-espresso">Third-party links</h2>
            <p className="mt-3">
              Our site links to third-party services including Google Maps, Instagram, and Swiggy. These services have their own privacy policies and practices.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-espresso">Contact</h2>
            <p className="mt-3">
              For questions about this policy, please contact Velora at{" "}
              <a href={`tel:${siteConfig.contact.phone}`} className="text-cocoa underline decoration-cocoa/30 underline-offset-4">{siteConfig.contact.phoneDisplay}</a>.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
