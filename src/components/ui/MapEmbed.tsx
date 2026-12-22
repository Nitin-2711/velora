"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative min-h-[420px] overflow-hidden bg-[#E8DDD0] lg:min-h-full">
      {loaded ? (
        <iframe
          title="Velora by The Mark Chocolataria location on Google Maps"
          src={siteConfig.maps.embedQuery}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-espresso/15 bg-ivory/70">
            <MapPin className="h-6 w-6 text-cocoa" />
          </div>
          <div>
            <p className="font-display text-2xl text-espresso">Find us in Model Town</p>
            <p className="mt-2 max-w-xs text-sm leading-7 text-espresso/65">
              {siteConfig.address.full}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="inline-flex min-h-[44px] items-center border border-espresso/30 px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-espresso uppercase transition hover:bg-espresso hover:text-ivory"
          >
            Load map
          </button>
          <a
            href={siteConfig.maps.directions}
            data-track="directions_click"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] tracking-wide text-cocoa underline decoration-cocoa/30 underline-offset-4 hover:decoration-cocoa"
          >
            Open in Google Maps
          </a>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 border border-espresso/10" />
    </div>
  );
}
