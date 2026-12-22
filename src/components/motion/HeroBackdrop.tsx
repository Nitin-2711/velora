"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type BackdropSlide = {
  src: string;
  alt: string;
  position?: string;
};

const slides: BackdropSlide[] = [
  {
    src: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=85&w=2000&auto=format&fit=crop",
    alt: "Rich chocolate dessert with warm ambient lighting",
    position: "object-[center_45%]",
  },
  {
    src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=85&w=2000&auto=format&fit=crop",
    alt: "Glazed chocolate brownie, representative dessert photography",
    position: "object-[center_55%]",
  },
  {
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=85&w=2000&auto=format&fit=crop",
    alt: "Layered chocolate cake, representative dessert photography",
    position: "object-[center_50%]",
  },
];

const INTERVAL = 6000;

/** Auto-cycling, crossfading hero photography — CSS transitions only. */
export function HeroBackdrop() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    const start = () => {
      if (timer !== undefined) return;
      timer = window.setInterval(() => {
        if (document.visibilityState === "visible") {
          setActive((i) => (i + 1) % slides.length);
        }
      }, INTERVAL);
    };
    const stop = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
    };

    start();
    const onVisibility = () => (document.visibilityState === "visible" ? start() : stop());
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="hero-parallax absolute inset-0" aria-hidden={false}>
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`hero-slide absolute inset-0 ${i === active ? "is-active" : ""}`}
          aria-hidden={i !== active}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            sizes="100vw"
            className={`object-cover ${slide.position ?? ""}`}
          />
        </div>
      ))}
    </div>
  );
}
