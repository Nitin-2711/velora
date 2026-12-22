import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Clock, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

const enter = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian text-ivory">
      {/* Cinematic layered backdrop */}
      <div className="hero-media absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=85&w=2000&auto=format&fit=crop"
          alt="Rich chocolate dessert with warm ambient lighting"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(102deg,rgba(14,8,6,0.96)_0%,rgba(26,15,11,0.82)_48%,rgba(26,15,11,0.34)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-obsidian/50" />
      <div className="hero-glow absolute inset-0" />
      <div className="grain absolute inset-0" />

      {/* Architectural gold framing with corner accents */}
      <div className="pointer-events-none absolute inset-4 border border-gold/25 sm:inset-7 lg:inset-9" />
      <div className="pointer-events-none absolute inset-5 border border-gold/10 sm:inset-8 lg:inset-10" />
      <span className="pointer-events-none absolute top-4 left-4 h-2 w-2 rotate-45 bg-gold/80 sm:top-7 sm:left-7 lg:top-9 lg:left-9" />
      <span className="pointer-events-none absolute top-4 right-4 h-2 w-2 rotate-45 bg-gold/80 sm:top-7 sm:right-7 lg:top-9 lg:right-9" />
      <span className="pointer-events-none absolute bottom-4 left-4 h-2 w-2 rotate-45 bg-gold/80 sm:bottom-7 sm:left-7 lg:bottom-9 lg:left-9" />
      <span className="pointer-events-none absolute right-4 bottom-4 h-2 w-2 rotate-45 bg-gold/80 sm:right-7 sm:bottom-7 lg:right-9 lg:bottom-9" />

      {/* Top atelier line */}
      <div
        className="hero-fade container-shell relative z-10 flex items-center justify-between pt-24 text-[10px] font-semibold tracking-[0.3em] text-ivory/60 uppercase sm:pt-32"
        style={enter(100)}
      >
        <span className="flex items-center gap-3">
          <span className="h-1 w-1 rotate-45 bg-gold" />
          Bareilly &middot; Est. 2019
        </span>
        <span className="hidden items-center gap-2 sm:flex">
          <Clock size={12} className="text-gold" />
          Open daily &middot; 12 PM &ndash; 12 AM
        </span>
      </div>

      {/* Main editorial composition */}
      <div className="container-shell relative z-10 grid items-center gap-10 py-8 sm:gap-12 sm:py-12 lg:grid-cols-[1.15fr_0.62fr] lg:gap-16 lg:py-8">
        <div className="max-w-3xl">
          <p
            className="hero-rise mb-5 flex items-center gap-4 text-[11px] font-semibold tracking-[0.34em] text-gold-soft uppercase"
            style={enter(160)}
          >
            <span className="h-px w-12 bg-gold" />
            Bareilly&rsquo;s chocolate atelier
          </p>

          <div className="overflow-hidden pb-2">
            <p
              className="hero-mask font-display text-[clamp(3.4rem,8.5vw,8rem)] leading-[0.82] tracking-[-0.04em] text-ivory drop-shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
              style={enter(200)}
            >
              VELORA
            </p>
          </div>
          <p
            className="hero-rise mt-4 flex items-center gap-4 text-[11px] font-medium tracking-[0.42em] text-gold uppercase sm:text-xs"
            style={enter(440)}
          >
            <span className="h-px w-9 bg-gold/70" />
            By The Mark Chocolataria
          </p>

          {/* Diamond ornament divider */}
          <div className="hero-fade mt-7 flex items-center gap-4" style={enter(480)}>
            <span className="h-px w-16 bg-gradient-to-r from-gold to-gold/20" />
            <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
            <span className="h-px w-6 bg-gold/25" />
          </div>

          <div className="mt-6 overflow-hidden pb-3">
            <h1
              className="hero-mask max-w-2xl font-display text-[clamp(2.3rem,5.6vw,4.9rem)] leading-[0.98] tracking-[-0.02em] text-ivory"
              style={enter(320)}
            >
              Life tastes{" "}
              <span className="gold-foil italic">better here.</span>
            </h1>
          </div>

          <p
            className="hero-rise mt-5 max-w-xl text-base leading-8 text-ivory/82 sm:text-lg"
            style={enter(580)}
          >
            {siteConfig.subheadline} Chocolate cravings, sweet conversations, and
            little moments worth celebrating.
          </p>

          <div
            className="hero-rise mt-8 flex flex-wrap items-center gap-4"
            style={enter(720)}
          >
            <Button href="/menu" variant="gold">
              Explore Our Menu <ArrowUpRight size={15} />
            </Button>
            <Button
              href={siteConfig.maps.directions}
              external
              data-track="directions_click"
              variant="light"
            >
              Get Directions <span aria-hidden="true">→</span>
            </Button>
          </div>

          <p
            className="hero-rise mt-6 flex items-center gap-2 text-xs tracking-[0.14em] text-ivory/55 uppercase"
            style={enter(840)}
          >
            <MapPin size={13} className="text-gold" />
            74-A, Model Town, Near Sabji Mandi, Bareilly
          </p>
        </div>

        {/* Floating editorial feature */}
        <div
          className="hero-fade relative mx-auto hidden w-full max-w-sm lg:block"
          style={enter(660)}
        >
          <div className="pointer-events-none absolute -top-5 -right-5 h-32 w-32 border-t border-r border-gold/40" />
          <div className="relative border border-gold/40 bg-espresso/55 p-3 backdrop-blur-md">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#2B1A13]">
              <Image
                src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=85&w=1000&auto=format&fit=crop"
                alt="Rich chocolate indulgence, representative dessert photography"
                fill
                sizes="(max-width: 1280px) 35vw, 26vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent" />
              <div className="pointer-events-none absolute inset-3 border border-gold/35" />

              {/* Gold monogram seal */}
              <div className="absolute top-6 left-6 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/70 bg-obsidian/75 backdrop-blur-sm">
                <span className="font-display text-2xl leading-none text-gold-soft">V</span>
                <span className="mt-0.5 text-[7px] tracking-[0.2em] text-gold uppercase">2019</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.28em] text-gold uppercase">
                  <Sparkles size={12} /> The house specialty
                </p>
                <p className="mt-3 font-display text-3xl leading-tight text-ivory">
                  Crafted for the <span className="italic text-gold-soft">craving.</span>
                </p>
                <div className="gold-hairline mt-5" />
                <Link
                  href="/menu"
                  className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-ivory/80 uppercase transition hover:text-gold-soft"
                >
                  Discover the menu <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom atelier strip */}
      <div
        className="hero-fade relative z-10 border-t border-gold/20 bg-obsidian/60 backdrop-blur-md"
        style={enter(950)}
      >
        <div className="container-shell grid grid-cols-2 gap-y-4 py-4 sm:grid-cols-4 sm:gap-6 sm:py-5">
          {[
            { k: "Crafted with", v: "Rich chocolate" },
            { k: "Neighbourhood", v: "Model Town, Bareilly" },
            { k: "Open daily", v: siteConfig.hours.display },
            { k: "Delivery", v: "Order on Swiggy" },
          ].map((item, i) => (
            <div
              key={item.k}
              className={`flex flex-col gap-1 px-3 sm:px-5 ${i > 0 ? "sm:border-l sm:border-gold/20" : ""}`}
            >
              <span className="text-[9px] font-semibold tracking-[0.26em] text-gold uppercase">
                {item.k}
              </span>
              {i === 3 ? (
                <a
                  href={siteConfig.ordering.swiggy}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="order_online_click"
                  className="inline-flex items-center gap-1 font-display text-lg leading-tight text-ivory/90 transition hover:text-gold-soft"
                >
                  {item.v} <ArrowUpRight size={12} />
                </a>
              ) : (
                <span className="font-display text-lg leading-tight text-ivory/90">{item.v}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <a
        href="#signature"
        className="hero-fade absolute bottom-24 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-gold-soft/70 transition hover:text-gold-soft lg:flex"
        style={enter(1150)}
        aria-label="Scroll to content"
      >
        <span className="text-[9px] tracking-[0.32em] uppercase">Discover</span>
        <span className="arrow-float">
          <ArrowDown size={15} />
        </span>
      </a>
    </section>
  );
}
