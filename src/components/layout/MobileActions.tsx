"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, MapPin, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileActions() {
  const pathname = usePathname();
  const menuActive = pathname.startsWith("/menu");

  const itemClass = (active: boolean) =>
    cn(
      "press flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[9px] font-semibold tracking-[0.12em] uppercase",
      active
        ? "bg-ivory/[0.09] text-gold-soft shadow-[inset_0_1px_0_rgba(255,244,225,0.1)]"
        : "text-ivory/72 hover:bg-ivory/[0.05] hover:text-ivory"
    );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] md:hidden">
      <div
        className="glass-dark mx-auto flex max-w-sm items-center gap-1 rounded-full p-1.5"
        aria-label="Quick actions"
      >
        <Link href="/menu" className={itemClass(menuActive)}>
          <BookOpen size={18} className="text-gold" />
          Menu
        </Link>
        <a
          href={siteConfig.maps.directions}
          target="_blank"
          rel="noopener noreferrer"
          data-track="directions_click"
          className={itemClass(false)}
        >
          <MapPin size={18} className="text-gold" />
          Directions
        </a>
        <a
          href={siteConfig.ordering.swiggy}
          target="_blank"
          rel="noopener noreferrer"
          data-track="order_online_click"
          className={itemClass(false)}
        >
          <ShoppingBag size={18} className="text-gold" />
          Order
        </a>
      </div>
    </div>
  );
}
