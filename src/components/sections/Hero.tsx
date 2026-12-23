import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Clock, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { HeroBackdrop } from "@/components/motion/HeroBackdrop";
import { HeroMotion } from "@/components/motion/HeroMotion";
import { HeroIntro } from "@/components/sections/HeroIntro";
import { HeroSpotlight } from "@/components/sections/HeroSpotlight";

const enter = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-obsidian text-ivory">
      {/* Opening title card — logo splits open to unveil the hero */}
      <HeroIntro />

      <HeroMotion />

      {/* Auto-cycling, crossfading cinematic backdrop with scroll parallax */}
      <HeroBackdrop />
      <div className="absolute inset-0 bg-[linear-gradient(102deg,rgba(14,8,6,0.96)_0%,rgba(26,15,11,0.82)_48%,rgba(26,15,11,0.34)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-obsidian/50" />
      <div className="hero-glow absolute inset-0" />
      <div className="grain absolute inset-0" />

      {/* Top atelier line — clears the fixed header */}
      <div
        className="hero-fade container-shell relative z-10 flex items-center justify-between pt-[88px] pb-2 text-[10px] font-semibold tracking-[0.3em] text-ivory/60 uppercase sm:pt-[92px]"
        style={enter(100)}
      >
        <span className="flex items-center gap-3">
          <span className="hero-diamond h-1 w-1 rotate-45 bg-gold" />
          Bareilly &middot; Est. {siteConfig.established}
        </span>
        <span className="hidden items-center gap-2 sm:flex">
          <Clock size={12} className="text-gold" />
          Open daily &middot; 12 PM &ndash; 12 AM
        </span>
      </div>

      {/* Framed editorial stage — bounded between top line and bottom strip, never crossing header */}
      <div className="relative z-10 flex flex-1 px-4 sm:px-7 lg:px-9">
        <div className="relative flex w-full items-center border border-gold/25">
          <div className="pointer-events-none absolute inset-1.5 border border-gold/10" />
          <span className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 rotate-45 bg-gold/80" />
          <span className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 rotate-45 bg-gold/80" />
          <span className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 rotate-45 bg-gold/80" />
          <span className="pointer-events-none absolute -right-1 -bottom-1 h-2 w-2 rotate-45 bg-gold/80" />

          <a
            href="#signature"
            className="hero-fade absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 text-gold-soft/70 transition hover:text-gold-soft lg:flex"
            style={enter(1150)}
            aria-label="Scroll to content"
          >
            <span className="text-[9px] tracking-[0.32em] uppercase">Discover</span>
            <span className="arrow-float">
              <ArrowDown size={15} />
            </span>
          </a>

          <div className="container-shell grid w-full items-center gap-8 py-8 sm:gap-12 sm:py-10 lg:grid-cols-[1.15fr_0.62fr] lg:gap-14 lg:py-10">
            <div className="max-w-3xl">
              <p
                className="hero-rise mb-3 flex items-center gap-4 text-[10px] font-semibold tracking-[0.3em] text-gold-soft uppercase sm:mb-5 sm:text-[11px] sm:tracking-[0.34em]"
                style={enter(160)}
              >
                <span className="h-px w-10 bg-gold sm:w-12" />
                Bareilly&rsquo;s chocolate atelier
              </p>

              <div className="overflow-hidden pb-3">
                <div className="hero-mask" style={enter(140)}>
                  <p className="sr-only">Velora</p>
                  <span className="wordmark" aria-hidden="true">
                    <span className="wordmark-base">VELORA</span>
                    <span className="wordmark-cutout">
                      <span className="wordmark-photo">VELORA</span>
                    </span>
                    <span className="wordmark-reveal-line" />
                  </span>
                </div>
              </div>
              <p
                className="hero-rise mt-3 flex items-center gap-4 text-[10px] font-medium tracking-[0.34em] text-gold uppercase sm:mt-4 sm:text-xs sm:tracking-[0.42em]"
                style={enter(440)}
              >
                <span className="h-px w-9 bg-gold/70" />
                By The Mark Chocolataria
              </p>

              {/* Animated diamond ornament divider */}
              <div className="hero-fade mt-4 flex items-center gap-4 sm:mt-7" style={enter(480)}>
                <span className="hero-rule h-px w-14 bg-gradient-to-r from-gold to-gold/20 sm:w-16" />
                <span className="hero-diamond h-1.5 w-1.5 rotate-45 border border-gold" />
                <span className="h-px w-6 bg-gold/25" />
              </div>

              <div className="mt-4 overflow-hidden pb-3 sm:mt-6">
                <h1
                  className="hero-mask max-w-2xl font-display text-[clamp(2.1rem,5.6vw,4.9rem)] leading-[0.98] tracking-[-0.02em] text-ivory"
                  style={enter(320)}
                >
                  Life tastes{" "}
                  <span className="gold-foil italic">better here.</span>
                </h1>
              </div>

              <div className="hero-rise mt-5 flex max-w-2xl flex-col gap-5 sm:mt-6 sm:flex-row sm:items-end sm:gap-8" style={enter(580)}>
                <p className="max-w-xl text-sm leading-7 text-ivory/82 sm:text-base sm:leading-8 lg:text-lg">
                  {siteConfig.subheadline} Chocolate cravings, sweet conversations, and
                  little moments worth celebrating.
                </p>
                <div className="hero-note hidden shrink-0 self-start sm:block sm:self-auto">
                  <p className="text-[9px] font-semibold tracking-[0.28em] text-gold/80 uppercase">House note</p>
                  <p className="mt-1.5 font-display text-[1.2rem] leading-none text-ivory/90 italic sm:mt-2 sm:text-[1.35rem]">
                    A little rich.
                    <span className="mt-1 block text-gold-soft">A little warm.</span>
                  </p>
                </div>
              </div>

              <div
                className="hero-rise mt-5 flex flex-wrap items-center gap-2 sm:mt-8 sm:gap-4"
                style={enter(720)}
              >
                <Button
                  href="/menu"
                  variant="gold"
                  className="btn-sheen px-3 py-2 text-[9px] tracking-[0.06em] sm:px-7 sm:py-3.5 sm:text-[12px] sm:tracking-[0.16em]"
                >
                  Explore Our Menu <ArrowUpRight size={15} />
                </Button>
                <Button
                  href={siteConfig.maps.directions}
                  external
                  data-track="directions_click"
                  variant="light"
                  className="group px-3 py-2 text-[9px] tracking-[0.06em] sm:px-7 sm:py-3.5 sm:text-[12px] sm:tracking-[0.16em]"
                >
                  Get Directions <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Button>
              </div>

              <p
                className="hero-rise mt-3 flex items-center gap-2 text-[10px] tracking-[0.08em] text-ivory/55 uppercase sm:mt-6 sm:text-xs sm:tracking-[0.14em]"
                style={enter(840)}
              >
                <MapPin size={13} className="shrink-0 text-gold" />
                74-A, Model Town, Near Sabji Mandi, Bareilly
              </p>
            </div>

            {/* Interactive editorial spotlight */}
            <div className="hero-fade" style={enter(660)}>
              <HeroSpotlight />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom atelier strip — content clears the fixed mobile quick-action bar */}
      <div
        className="hero-fade relative z-10 mt-2 border-t border-gold/20 bg-obsidian/70 backdrop-blur-md sm:mt-4"
        style={enter(950)}
      >
        <div className="container-shell grid grid-cols-2 gap-x-4 gap-y-1 pt-2.5 pb-[calc(1rem+156px)] sm:gap-6 sm:gap-y-3 sm:pt-4 sm:pb-5">
          {[
            { k: "Crafted with", v: "Rich chocolate", icon: Sparkles },
            { k: "Neighbourhood", v: "Model Town, Bareilly", icon: MapPin },
            { k: "Open daily", v: siteConfig.hours.display, icon: Clock },
            { k: "Delivery", v: "Order on Swiggy", icon: ArrowUpRight },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.k}
                className={`group flex flex-col gap-1 px-2 transition-colors duration-500 hover:bg-gold/[0.06] sm:px-5 ${i > 0 ? "sm:border-l sm:border-gold/20" : ""}`}
              >
                <span className="flex items-center gap-2 text-[8px] font-semibold tracking-[0.18em] text-gold uppercase sm:text-[9px] sm:tracking-[0.26em]">
                  <Icon size={10} className="shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  {item.k}
                </span>
                {i === 3 ? (
                  <a
                    href={siteConfig.ordering.swiggy}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="order_online_click"
                    className="inline-flex items-center gap-1 font-display text-[0.95rem] leading-tight text-ivory/90 transition group-hover:text-gold-soft sm:text-lg"
                  >
                    {item.v} <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="font-display text-[0.95rem] leading-tight text-ivory/90 transition group-hover:text-gold-soft sm:text-lg">{item.v}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
