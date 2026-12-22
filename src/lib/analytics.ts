/**
 * Analytics event stubs.
 * Wire these to GA4 / Meta Pixel / Vercel Analytics when configured and consented.
 * Do not collect unnecessary personal information.
 */
export type AnalyticsEvent =
  | "menu_view"
  | "menu_item_view"
  | "directions_click"
  | "order_online_click"
  | "call_click"
  | "whatsapp_click"
  | "instagram_click"
  | "share_click"
  | "qr_menu_visit";

export function trackEvent(name: AnalyticsEvent, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;
  // GA4
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", name, params ?? {});
  }
  // Vercel Analytics custom events can be wired here.
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", name, params ?? {});
  }
}
