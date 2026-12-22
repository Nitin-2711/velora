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

  const solid = scrolled || !isHome || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out",
        solid
          ? "border-b border-gold/20 bg-obsidian/92 shadow-[0_12px_40px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="container-shell flex h-20 items-center justify-between gap-4" aria-label="Primary">
        <Link href="/" className="relative z-10 flex items-center gap-3" aria-label="Velora home">
          <Image
            src="/images/brand/logo.svg"
            alt="Velora by The Mark Chocolataria"
            width={170}
            height={40}
            priority
            className="h-9 w-auto brightness-0 invert transition duration-500"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative py-2 text-[13px] font-medium tracking-[0.14em] text-ivory/85 uppercase transition-colors hover:text-gold-soft",
                  active && "text-gold-soft"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px bg-gold transition-all duration-500 ease-out",
                    active ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            );
          })}
          <a
            href={siteConfig.ordering.swiggy}
            data-track="order_online_click"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border border-gold/60 bg-gold/10 px-5 py-2.5 text-[12px] font-semibold tracking-[0.16em] text-gold-soft uppercase transition-all duration-500 hover:border-gold hover:bg-gold hover:text-espresso"
          >
            Order Online
          </a>
        </div>

        <button
          type="button"
          className="relative z-10 inline-flex h-11 w-11 items-center justify-center text-ivory transition hover:text-gold md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden border-t border-gold/15 bg-obsidian/98 transition-all duration-500 ease-out md:hidden",
          open ? "max-h-[34rem] border-gold/20" : "max-h-0 border-transparent"
        )}
      >
        <div className="container-shell flex flex-col gap-1 py-6">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-gold/10 py-3.5 text-[13px] font-medium tracking-[0.16em] uppercase",
                  active ? "text-gold-soft" : "text-ivory/85"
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
            className="mt-5 inline-flex items-center justify-center bg-gold px-5 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-espresso uppercase"
          >
            Order Online
          </a>
        </div>
      </div>
    </header>
  );
}
