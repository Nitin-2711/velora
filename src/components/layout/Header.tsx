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
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "bg-ivory/95 shadow-[0_1px_0_rgba(33,20,15,0.08)] backdrop-blur-md"
          : "bg-transparent"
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
            className={cn("h-9 w-auto transition duration-300", !solid && "brightness-0 invert")}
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
                  "group relative py-2 text-[13px] font-medium tracking-[0.14em] uppercase transition-colors",
                  solid ? "text-espresso/80 hover:text-espresso" : "text-ivory/85 hover:text-ivory"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px bg-gold transition-all duration-300",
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
            className={cn(
              "inline-flex items-center border px-5 py-2.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-all duration-300",
              solid
                ? "border-espresso text-espresso hover:bg-espresso hover:text-ivory"
                : "border-ivory/50 text-ivory hover:bg-ivory hover:text-espresso"
            )}
          >
            Order Online
          </a>
        </div>

        <button
          type="button"
          className={cn(
            "relative z-10 inline-flex h-11 w-11 items-center justify-center md:hidden",
            solid ? "text-espresso" : "text-ivory"
          )}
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
          "overflow-hidden border-t border-espresso/10 bg-ivory transition-all duration-300 md:hidden",
          open ? "max-h-[32rem]" : "max-h-0 border-transparent"
        )}
      >
        <div className="container-shell flex flex-col gap-1 py-6">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "py-3 text-[13px] font-medium tracking-[0.16em] uppercase",
                  active ? "text-gold" : "text-espresso/80"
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
            className="mt-4 inline-flex items-center justify-center border border-espresso bg-espresso px-5 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-ivory"
          >
            Order Online
          </a>
        </div>
      </div>
    </header>
  );
}
