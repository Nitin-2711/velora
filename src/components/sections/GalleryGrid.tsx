"use client";

import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const images = [
  { src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1400&auto=format&fit=crop", alt: "Rich chocolate brownie with glaze", tall: true },
  { src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=900&auto=format&fit=crop", alt: "Chocolate dessert in a glass", tall: false },
  { src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=900&auto=format&fit=crop", alt: "Decadent chocolate cake", tall: false },
  { src: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?q=80&w=900&auto=format&fit=crop", alt: "Dark chocolate pieces and dessert", tall: false },
  { src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=900&auto=format&fit=crop", alt: "Dessert with chocolate drizzle", tall: false },
  { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=900&auto=format&fit=crop", alt: "Coffee with warm café ambience", tall: true },
  { src: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=900&auto=format&fit=crop", alt: "Hot chocolate with cream", tall: false },
  { src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=900&auto=format&fit=crop", alt: "Coffee being prepared in a café", tall: false },
];

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const prev = () => setActive((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  const next = () => setActive((i) => (i === null ? null : (i + 1) % images.length));

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((img, i) => (
          <Reveal key={img.src} delay={i * 0.03} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group lux-card relative block w-full overflow-hidden p-2.5 text-left"
              aria-label={`Open image: ${img.alt}`}
            >
              <div className={`relative overflow-hidden bg-[#2B1A13] ${img.tall ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-espresso/0 transition duration-500 group-hover:bg-espresso/25" />
                <div className="pointer-events-none absolute inset-3 rounded-[0.9rem] border border-gold/25 opacity-0 transition duration-500 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-2 rounded-full border border-ivory/20 bg-obsidian/55 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-ivory uppercase opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-0 group-hover:opacity-100">
                  View
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-xs text-espresso/45">
        Photography shown includes representative dessert imagery. Replace with authentic Velora photography before launch.
      </p>

      {active !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-2xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={close}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
          }}
        >
          <button type="button" onClick={close} className="ios-round-btn absolute top-5 right-5 z-10 h-11 w-11 sm:top-8 sm:right-8" aria-label="Close">
            <X size={20} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} className="ios-round-btn absolute left-3 z-10 h-11 w-11 sm:left-7 sm:h-12 sm:w-12" aria-label="Previous image">
            <ChevronLeft size={22} />
          </button>
          <div
            className="relative aspect-[4/5] w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-gold/25 bg-[#2B1A13] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_40px_100px_-30px_rgba(0,0,0,0.85)] sm:p-2.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[1.35rem]">
              <Image src={images[active].src} alt={images[active].alt} fill sizes="100vw" className="object-contain" priority />
            </div>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} className="ios-round-btn absolute right-3 z-10 h-11 w-11 sm:right-7 sm:h-12 sm:w-12" aria-label="Next image">
            <ChevronRight size={22} />
          </button>
          <p className="absolute bottom-5 left-1/2 max-w-[calc(100%-2rem)] -translate-x-1/2 truncate rounded-full border border-ivory/15 bg-obsidian/55 px-5 py-2.5 text-center text-xs tracking-wide text-ivory/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:bottom-7">
            {images[active].alt}
          </p>
        </div>
      )}
    </>
  );
}
