import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";

const nav = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/experience" },
  { label: "Gallery", href: "/gallery" },
  { label: "Visit Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-obsidian text-ivory">
      <div className="gold-hairline" />
      <div className="container-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-20">
        <div className="lg:pr-6">
          <Image
            src="/images/brand/logo.svg"
            alt="Velora by The Mark Chocolataria"
            width={320}
            height={72}
            className="h-10 w-auto brightness-0 invert"
          />
          <p className="mt-6 max-w-xs text-sm leading-7 text-ivory/72">
            A premium dessert destination in the heart of Bareilly. Crafted for
            chocolate cravings, sweet conversations, and moments worth celebrating.
          </p>
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 text-sm tracking-wide text-ivory/80 transition hover:text-gold"
            aria-label="Visit Velora on Instagram"
          >
            <InstagramIcon width={18} height={18} />
            <span>{siteConfig.social.instagramHandle}</span>
          </a>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Explore</p>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-ivory/75 transition hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={siteConfig.ordering.swiggy}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ivory/75 transition hover:text-ivory"
              >
                Order Online
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Visit</p>
          <ul className="mt-5 space-y-4 text-sm text-ivory/75">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-1 shrink-0 text-gold" />
              <span className="leading-7">{siteConfig.address.full}</span>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="mt-1 shrink-0 text-gold" />
              <span>
                {siteConfig.hours.display}
                <span className="block text-ivory/55">Monday to Sunday</span>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Contact</p>
          <ul className="mt-5 space-y-4 text-sm text-ivory/75">
            <li>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                data-track="call_click"
                className="inline-flex items-center gap-3 transition hover:text-ivory"
              >
                <Phone size={16} className="text-gold" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 transition hover:text-ivory"
              >
                <MapPin size={16} className="text-gold" />
                Get Directions
              </a>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-6 text-ivory/45">
            Prices shown on this website are based on publicly listed delivery information and may vary at the café.
          </p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-shell flex flex-col gap-4 py-6 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition hover:text-ivory/80">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-ivory/80">Terms</Link>
            <Link href="/offers" className="transition hover:text-ivory/80">Offers</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
