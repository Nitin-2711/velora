"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";

/**
 * Lightweight delegated conversion tracking. Disabled unless analytics provider
 * (gtag / configured SDK) is present. No personal data is collected.
 */
export function AnalyticsBridge() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!target) return;
      const event = target.dataset.track as AnalyticsEvent | undefined;
      if (!event) return;
      const params: Record<string, string> = {};
      if (target.dataset.trackLabel) params.label = target.dataset.trackLabel;
      trackEvent(event, params);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
