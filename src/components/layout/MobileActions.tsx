import Link from "next/link";
import { BookOpen, MapPin, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-espresso/10 bg-ivory/96 backdrop-blur-md md:hidden">
      <div
        className="mx-auto grid max-w-lg grid-cols-3 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2"
        aria-label="Quick actions"
      >
        <Link
          href="/menu"
          className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-espresso/80 uppercase"
        >
          <BookOpen size={18} className="text-cocoa" />
          Menu
        </Link>
        <a
          href={siteConfig.maps.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-espresso/80 uppercase"
        >
          <MapPin size={18} className="text-cocoa" />
          Directions
        </a>
        <a
          href={siteConfig.ordering.swiggy}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-espresso/80 uppercase"
        >
          <ShoppingBag size={18} className="text-cocoa" />
          Order
        </a>
      </div>
    </div>
  );
}
