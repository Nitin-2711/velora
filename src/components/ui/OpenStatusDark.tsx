"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

function getStatus(): { open: boolean; label: string } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: siteConfig.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const h = hour === 24 ? 0 : hour;
  const total = h * 60 + minute;
  const [openH, openM] = siteConfig.hours.opens.split(":").map(Number);
  const [closeH, closeM] = siteConfig.hours.closes.split(":").map(Number);
  const openMin = openH * 60 + openM;
  const closeMin = closeH * 60 + closeM;
  let open = false;
  if (closeMin === 0) open = total >= openMin && total < 24 * 60;
  else if (closeMin > openMin) open = total >= openMin && total < closeMin;
  else open = total >= openMin || total < closeMin;
  return { open, label: open ? "Open now" : "Closed now" };
}

export function OpenStatusDark() {
  const [status, setStatus] = useState<{ open: boolean; label: string } | null>(null);
  useEffect(() => {
    const update = () => setStatus(getStatus());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-espresso/8 bg-soft-white/70 px-3 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md" aria-live="polite">
      <span className={`inline-block h-2 w-2 rounded-full ${status ? (status.open ? "bg-[#6E8A4A]" : "bg-[#C47A5A]") : "bg-espresso/20"}`} />
      <span className="text-xs font-medium tracking-wide text-espresso/75">{status ? status.label : "Checking hours…"}</span>
    </div>
  );
}
