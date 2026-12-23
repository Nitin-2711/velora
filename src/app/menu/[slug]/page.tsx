import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { getMenuItemBySlug, menuItems, getCategoryLabel } from "@/data/menu";
import { formatINR } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { ShareButton } from "@/components/ui/ShareButton";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return menuItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);
  if (!item) return {};
  return {
    title: item.name,
    description: `${item.description} Available at Velora by The Mark Chocolataria, Model Town, Bareilly.`,
    alternates: { canonical: `/menu/${item.slug}` },
    openGraph: {
      title: `${item.name} | Velora Bareilly`,
      description: item.description,
      url: `/menu/${item.slug}`,
      images: [{ url: "/images/brand/og-cover.svg", width: 1200, height: 630, alt: item.name }],
    },
  };
}

export default async function MenuItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);
  if (!item) notFound();

  const related = menuItems
    .filter((i) => i.category === item.category && i.id !== item.id)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    description: item.description,
    url: `${siteConfig.url}/menu/${item.slug}`,
    offers: item.price
      ? {
          "@type": "Offer",
          price: item.price,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        }
      : undefined,
    menuAddOn: [],
  };

  return (
    <div className="bg-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="velvet border-b border-gold/20 pt-28 pb-8 sm:pt-36">
        <div className="container-shell">
          <Link
            href="/menu"
            className="press inline-flex items-center gap-2 rounded-full border border-gold/25 bg-ivory/[0.05] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-gold-soft uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md hover:border-gold hover:text-ivory"
          >
            <ArrowLeft size={14} /> Back to menu
          </Link>
        </div>
      </div>

      <div className="silk container-shell py-14 pb-20 sm:py-20 sm:pb-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="photo-frame lux-frame relative aspect-[4/5]">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="cream-panel flex flex-col justify-center border border-gold/30 p-7 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <p className="eyebrow">{getCategoryLabel(item.category)}</p>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] tracking-[-0.02em] text-espresso">
              {item.name}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-espresso/72">{item.description}</p>

            <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2">
              {item.price ? (
                <p className="font-display text-4xl text-cocoa">{formatINR(item.price)}</p>
              ) : (
                <p className="font-display text-3xl text-cocoa">Price on request</p>
              )}
              <p className="pb-1 text-xs tracking-wide text-espresso/45">
                {item.priceType === "listed-delivery"
                  ? "Listed delivery price · may vary at café"
                  : "Please confirm with café"}
              </p>
            </div>

            {(item.dietaryInformation.length > 0 || item.allergens.length > 0) && (
              <div className="mt-8 space-y-4 border-y border-espresso/10 py-6">
                {item.dietaryInformation.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.dietaryInformation.includes("vegetarian") && (
                      <span className="rounded-full border border-pistachio/30 px-3 py-1.5 text-[11px] tracking-wide text-pistachio">
                        Vegetarian
                      </span>
                    )}
                    {item.dietaryInformation.includes("contains-nuts") && (
                      <span className="rounded-full border border-espresso/15 px-3 py-1.5 text-[11px] tracking-wide text-espresso/60">
                        Contains nuts
                      </span>
                    )}
                  </div>
                )}
                {item.allergens.length > 0 && (
                  <p className="text-sm text-espresso/60">
                    <span className="font-medium text-espresso/75">Allergens:</span>{" "}
                    {item.allergens.join(", ")}
                  </p>
                )}
                <p className="text-xs leading-6 text-espresso/45">
                  Dietary and allergen information is indicative. Please confirm with the café when ordering.
                </p>
              </div>
            )}

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={siteConfig.ordering.swiggy} external data-track="order_online_click">
                Order on Swiggy <ArrowUpRight size={14} />
              </Button>
              <Button href={siteConfig.maps.directions} external data-track="directions_click" variant="secondary">
                <MapPin size={14} /> Get Directions
              </Button>
              <ShareButton title={item.name} path={`/menu/${item.slug}`} />
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-espresso/60">
              <a href={`tel:${siteConfig.contact.phone}`} className="inline-flex items-center gap-2 hover:text-cocoa">
                <Phone size={14} /> {siteConfig.contact.phoneDisplay}
              </a>
              <span className="text-espresso/30">|</span>
              <span>{siteConfig.address.line1}, {siteConfig.address.city}</span>
            </div>

            <p className="mt-8 text-xs text-espresso/40">
              Source: public listing. Last verified: {new Date(item.lastVerified).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20 border-t border-espresso/10 pt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">More to love</p>
                <h2 className="mt-3 font-display text-3xl text-espresso sm:text-4xl">More from {getCategoryLabel(item.category)}</h2>
              </div>
              <Link href={`/menu?category=${item.category}`} className="text-[12px] font-semibold tracking-[0.14em] text-cocoa uppercase hover:text-gold">
                See all
              </Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id} href={`/menu/${r.slug}`} className="group block">
                  <div className="lux-card overflow-hidden p-2.5">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#2B1A13]">
                      <Image src={r.image} alt={r.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.05]" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl text-espresso group-hover:text-cocoa transition">{r.name}</h3>
                    {r.price && <span className="mt-1 font-display text-lg text-cocoa">{formatINR(r.price)}</span>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
