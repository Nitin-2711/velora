"use client";

import { useEffect } from "react";

/**
 * Lightweight, single-instance IntersectionObserver for all `.reveal` elements.
 * Content stays visible without JS; enhancement starts after hydration so
 * server-rendered attributes are never mutated during hydration.
 */
export function RevealController() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let io: IntersectionObserver | undefined;
    let mo: MutationObserver | undefined;
    let cancelled = false;

    const reveal = (el: HTMLElement) => {
      el.classList.add("is-visible");
      window.setTimeout(() => el.classList.remove("reveal-pending"), 100);
    };

    const start = () => {
      if (cancelled) return;
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              reveal(entry.target as HTMLElement);
              io?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
      );

      const observeAll = () => {
        document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight - 40) {
            reveal(el);
          } else {
            el.classList.add("reveal-pending");
            io?.observe(el);
          }
        });
      };

      observeAll();
      mo = new MutationObserver(() => window.requestAnimationFrame(observeAll));
      mo.observe(document.body, { childList: true, subtree: true });
    };

    // Wait two frames so React has completed hydration before class mutations.
    const raf1 = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(start);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      io?.disconnect();
      mo?.disconnect();
    };
  }, []);

  return null;
}
