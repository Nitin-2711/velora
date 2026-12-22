"use client";

import { useEffect } from "react";

/**
 * Lightweight hero interactivity: scroll parallax, cursor-following warm glow,
 * and subtle 3D tilt on the editorial feature card. Uses rAF + passive listeners
 * and CSS custom properties — no animation framework on the critical path.
 */
export function HeroMotion() {
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const card = hero.querySelector<HTMLElement>("[data-hero-card]");
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, window.innerHeight);
        hero.style.setProperty("--hero-scroll", `${Math.round(y)}px`);
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--hero-mx", `${Math.round(((e.clientX - r.left) / r.width) * 100)}%`);
      hero.style.setProperty("--hero-my", `${Math.round(((e.clientY - r.top) / r.height) * 100)}%`);

      if (card) {
        const cr = card.getBoundingClientRect();
        if (cr.width === 0) return;
        const dx = (e.clientX - (cr.left + cr.width / 2)) / cr.width;
        const dy = (e.clientY - (cr.top + cr.height / 2)) / cr.height;
        card.style.setProperty("--tilt-x", `${(-dy * 5).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(dx * 6).toFixed(2)}deg`);
      }
    };

    const onLeave = () => {
      card?.style.setProperty("--tilt-x", "0deg");
      card?.style.setProperty("--tilt-y", "0deg");
      hero.style.setProperty("--hero-mx", "72%");
      hero.style.setProperty("--hero-my", "38%");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
