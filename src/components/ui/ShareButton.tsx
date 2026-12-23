"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ShareButton({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}${path}`;
    trackEvent("share_click", { item: path });
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User dismissed or share unsupported — fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-espresso/15 bg-soft-white/70 px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-espresso uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md hover:border-espresso hover:bg-espresso hover:text-ivory"
      aria-label={`Share ${title}`}
    >
      {copied ? <Check size={14} /> : <Share2 size={14} />}
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
