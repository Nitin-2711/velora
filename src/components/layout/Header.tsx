"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/experience" },
  { label: "Gallery", href: "/gallery" },
  { label: "Visit Us", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (open) setOpen(false);
  }
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || !isHome;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          solid && "px-3 pt-3 sm:px-5 sm:pt-4"
        )}
      >
        <nav
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
            solid
              ? "glass-nav mx-auto h-16 w-full max-w-[1320px] rounded-full px-4 sm:px-6"
              : "container-shell h-20"
          )}
          aria-label="Primary"
        >
          <Link
            href="/"
            className="press relative z-10 flex shrink-0 items-center"
            aria-label="Velora home"
          >
            <Image
              src="/images/brand/logo.svg"
              alt="Velora by The Mark Chocolataria"
              width={320}
              height={72}
              priority
              className="h-8 w-auto brightness-0 invert sm:h-9"
            />
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "press relative rounded-full px-4 py-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase",
                    active
                      ? "bg-ivory/[0.09] text-gold-soft shadow-[inset_0_1px_0_rgba(255,244,225,0.1)]"
                      : "text-ivory/78 hover:bg-ivory/[0.06] hover:text-ivory"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={siteConfig.ordering.swiggy}
              data-track="order_online_click"
              target="_blank"
              rel="noopener noreferrer"
              className="press ml-2 inline-flex items-center rounded-full border border-gold/50 bg-gold/12 px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-gold-soft uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-gold hover:bg-gold hover:text-espresso"
            >
              Order Online
            </a>
          </div>

          <button
            type="button"
            className="press relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 bg-ivory/[0.06] text-ivory shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "glass-dark absolute inset-x-3 top-full z-40 mt-2 origin-top overflow-hidden rounded-[1.75rem] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden",
          open
            ? "pointer-events-auto max-h-[36rem] p-2.5 opacity-100"
            : "pointer-events-none max-h-0 border-transparent p-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-[13px] font-medium tracking-[0.14em] uppercase transition-colors",
                  active
                    ? "bg-gold/15 text-gold-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    : "text-ivory/82 hover:bg-ivory/[0.06] hover:text-ivory"
                )}
              >
                {link.label}
                {active && <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />}
              </Link>
            );
          })}
          <a
            href={siteConfig.ordering.swiggy}
            data-track="order_online_click"
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-2 inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-[#C4A064] via-[#DFC18C] to-[#B68B4C] px-5 text-[12px] font-semibold tracking-[0.16em] text-espresso uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_14px_30px_-16px_rgba(196,160,100,0.8)]"
          >
            Order Online
          </a>
        </div>
      </div>
    </header>
  );
}
