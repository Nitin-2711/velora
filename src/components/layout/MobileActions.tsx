import Link from "next/link";
import { BookOpen, MapPin, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-obsidian/96 backdrop-blur-xl md:hidden">
      <div
        className="mx-auto grid max-w-lg grid-cols-3 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        aria-label="Quick actions"
      >
        <Link
          href="/menu"
          className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-ivory/80 uppercase transition hover:text-gold-soft"
        >
          <BookOpen size={18} className="text-gold" />
          Menu
        </Link>
        <a
          href={siteConfig.maps.directions}
          target="_blank"
          rel="noopener noreferrer"
          data-track="directions_click"
          className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-ivory/80 uppercase transition hover:text-gold-soft"
        >
          <MapPin size={18} className="text-gold" />
          Directions
        </a>
        <a
          href={siteConfig.ordering.swiggy}
          target="_blank"
          rel="noopener noreferrer"
          data-track="order_online_click"
          className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-ivory/80 uppercase transition hover:text-gold-soft"
        >
          <ShoppingBag size={18} className="text-gold" />
          Order
        </a>
      </div>
    </div>
  );
}
