import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-obsidian text-ivory">
      {/* Cinematic background */}
      <div className="hero-media absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=85&w=1800&auto=format&fit=crop"
          alt="Rich chocolate dessert with warm ambient lighting"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(17,9,7,0.93)_0%,rgba(26,15,11,0.74)_46%,rgba(26,15,11,0.32)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-obsidian/45" />
      <div className="grain absolute inset-0" />

      {/* Fine gold architectural frame */}
      <div className="pointer-events-none absolute inset-5 border border-gold/25 sm:inset-8 lg:inset-10" />
      <div className="pointer-events-none absolute inset-6 border border-gold/10 sm:inset-9 lg:inset-11" />

      <div className="container-shell relative z-10 grid gap-12 pb-20 pt-32 lg:grid-cols-[1.15fr_0.45fr] lg:items-end lg:pb-24 lg:pt-40">
        <div className="max-w-3xl">
          <p
            className="hero-rise mb-7 flex items-center gap-4 text-[11px] font-semibold tracking-[0.32em] text-gold-soft uppercase"
            style={{ "--enter-delay": "120ms" } as React.CSSProperties}
          >
            <span className="h-px w-12 bg-gold" />
            Bareilly&rsquo;s chocolate atelier
          </p>

          <div className="overflow-hidden pb-2">
            <p
              className="hero-mask font-display text-[clamp(3.1rem,8vw,7.6rem)] leading-[0.84] tracking-[-0.035em] text-ivory"
              style={{ "--enter-delay": "160ms" } as React.CSSProperties}
            >
              VELORA
            </p>
          </div>
          <p
            className="hero-rise mt-3 flex items-center gap-4 text-[11px] font-medium tracking-[0.42em] text-gold uppercase sm:text-xs"
            style={{ "--enter-delay": "420ms" } as React.CSSProperties}
          >
            <span className="h-px w-8 bg-gold/60" />
            By The Mark Chocolataria
          </p>

          <div className="mt-9 h-px w-24 bg-gradient-to-r from-gold to-transparent" />

          <div className="mt-9 overflow-hidden pb-2">
            <h1
              className="hero-mask max-w-2xl font-display text-[clamp(2.2rem,5.4vw,4.7rem)] leading-[0.98] tracking-[-0.02em] text-ivory"
              style={{ "--enter-delay": "300ms" } as React.CSSProperties}
            >
              Life tastes{" "}
              <span className="italic text-gold-soft">better here.</span>
            </h1>
          </div>

          <p
            className="hero-rise mt-6 max-w-xl text-base leading-8 text-ivory/80 sm:text-lg"
            style={{ "--enter-delay": "560ms" } as React.CSSProperties}
          >
            {siteConfig.subheadline} Chocolate cravings, sweet conversations, and
            little moments worth celebrating.
          </p>

          <div
            className="hero-rise mt-10 flex flex-wrap items-center gap-4"
            style={{ "--enter-delay": "700ms" } as React.CSSProperties}
          >
            <Button href="/menu" variant="gold">
              Explore Our Menu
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
        </div>

        {/* Luxury visit plaque */}
        <div
          className="hero-fade hidden flex-col items-end gap-6 self-end pb-2 lg:flex"
          style={{ "--enter-delay": "860ms" } as React.CSSProperties}
        >
          <div className="w-full max-w-xs border border-gold/35 bg-espresso/55 p-7 backdrop-blur-md">
            <p className="text-[10px] font-semibold tracking-[0.3em] text-gold uppercase">Find us</p>
            <div className="gold-hairline mt-4" />
            <p className="mt-5 font-display text-3xl leading-tight text-ivory">
              Model Town, <span className="italic text-gold-soft">Bareilly</span>
            </p>
            <p className="mt-3 text-sm leading-7 text-ivory/65">
              74-A, Near Sabji Mandi
            </p>
            <p className="mt-4 text-xs tracking-[0.14em] text-ivory/60 uppercase">
              {siteConfig.hours.display}
            </p>
          </div>
        </div>
      </div>

      <a
        href="#signature"
        className="hero-fade absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-gold-soft/70 transition hover:text-gold-soft md:flex"
        style={{ "--enter-delay": "1100ms" } as React.CSSProperties}
        aria-label="Scroll to content"
      >
        <span className="text-[10px] tracking-[0.32em] uppercase">Discover</span>
        <span className="arrow-float">
          <ArrowDown size={16} />
        </span>
      </a>
    </section>
  );
}
