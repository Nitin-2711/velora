"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

type Slide = {
  eyebrow: string;
  title: string;
  accent: string;
  cta: string;
  href: string;
  src: string;
  alt: string;
};

const slides: Slide[] = [
  {
    eyebrow: "Chocolate indulgences",
    title: "Crafted for the",
    accent: "craving.",
    cta: "Browse brownies",
    href: "/menu?category=brownies",
    src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=85&w=1000&auto=format&fit=crop",
    alt: "Rich chocolate brownie, representative dessert photography",
  },
  {
    eyebrow: "Dubai kunafa specials",
    title: "Pistachio, kunafa &",
    accent: "gold.",
    cta: "Explore specials",
    href: "/menu?category=dubai-kunafa-specials",
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=85&w=1000&auto=format&fit=crop",
    alt: "Decadent layered chocolate dessert, representative photography",
  },
  {
    eyebrow: "Handcrafted sips",
    title: "Slow evenings,",
    accent: "chilled.",
    cta: "See beverages",
    href: "/menu?category=cold-beverages",
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=85&w=1000&auto=format&fit=crop",
    alt: "Café coffee in warm lighting, representative photography",
  },
];

const DURATION = 5500;

export function HeroSpotlight() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setActive((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearInterval(id);
  }, [paused, active]);

  const slide = slides[active];

  return (
    <div
      data-hero-card
      className="hero-card-tilt relative mx-auto hidden w-full max-w-sm lg:block"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute -inset-5 -z-10 rounded-[3rem] bg-gold/10 blur-3xl" />
      <div className="hero-sheen glass-dark relative overflow-hidden rounded-[2rem] p-2.5">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[#2B1A13]">
          {slides.map((s, i) => (
            <div
              key={s.src}
              className={`absolute inset-0 transition-all duration-[900ms] ease-out ${
                i === active ? "scale-100 opacity-100" : "pointer-events-none scale-105 opacity-0"
              }`}
              aria-hidden={i !== active}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                loading="eager"
                sizes="(max-width: 1280px) 35vw, 26vw"
                className="object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/10 to-transparent" />
          <div className="pointer-events-none absolute inset-3 rounded-[1.15rem] border border-gold/30" />

          {/* Gold monogram seal */}
          <div className="absolute top-5 left-5 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/55 bg-obsidian/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_10px_24px_-14px_rgba(0,0,0,0.7)] backdrop-blur-xl">
            <span className="font-display text-2xl leading-none text-gold-soft">V</span>
            <span className="mt-0.5 text-[7px] tracking-[0.2em] text-gold uppercase">{siteConfig.established}</span>
          </div>

          {/* Slide controls */}
          <div className="absolute top-5 right-5 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous highlight"
              className="ios-round-btn h-10 w-10"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next highlight"
              className="ios-round-btn h-10 w-10"
            >
              <ChevronRight size={17} />
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p key={`${active}-e`} className="card-soft-in flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] text-gold uppercase">
              <Sparkles size={12} /> {slide.eyebrow}
            </p>
            <p key={`${active}-t`} className="card-soft-in mt-3 font-display text-3xl leading-tight text-ivory">
              {slide.title} <span className="italic text-gold-soft">{slide.accent}</span>
            </p>
            <div className="gold-hairline mt-5" />
            <div className="mt-4 flex items-center justify-between gap-3">
              <Link
                href={slide.href}
                className="press inline-flex items-center gap-2 rounded-full border border-gold/35 bg-ivory/[0.07] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl hover:border-gold hover:bg-gold hover:text-espresso"
              >
                {slide.cta} <ArrowUpRight size={13} />
              </Link>
              <div
                className="flex items-center gap-1 rounded-full border border-ivory/12 bg-obsidian/45 px-2.5 py-2 backdrop-blur-xl"
                role="tablist"
                aria-label="Hero highlights"
              >
                {slides.map((s, i) => (
                  <button
                    key={s.eyebrow}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Show ${s.eyebrow}`}
                    onClick={() => go(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      i === active ? "w-5 bg-gold" : "w-1.5 bg-ivory/35 hover:bg-ivory/70"
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="mt-4 text-[9px] tracking-[0.12em] text-ivory/40 uppercase">Representative imagery</p>
          </div>

          {/* Auto-advance progress bar */}
          {!paused && (
            <div
              key={`progress-${active}`}
              className="spotlight-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-gold to-gold-soft"
            />
          )}
        </div>
      </div>
    </div>
  );
}
