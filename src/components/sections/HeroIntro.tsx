"use client";

import { useEffect, useState } from "react";

// Plays once on the initial hard load, and never on client-side route
// changes back to the homepage.
let introPlayed = false;

const INTRO_LIFETIME_MS = 1550;

export function HeroIntro() {
  const [active, setActive] = useState(!introPlayed);

  useEffect(() => {
    introPlayed = true;
  }, []);

  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => setActive(false), INTRO_LIFETIME_MS);
    return () => window.clearTimeout(id);
  }, [active]);

  if (!active) return null;

  return (
    <div className="hero-intro" aria-hidden="true">
      <div className="hero-intro-bloom" />
      <div className="hero-intro-panel hero-intro-panel-top" />
      <div className="hero-intro-panel hero-intro-panel-bottom" />
      <div className="hero-intro-seam" />
      <div className="hero-intro-logo">
        <div className="hero-intro-lockup">
          <span className="hero-intro-gem" />
          <span className="hero-intro-word">VELORA</span>
          <span className="hero-intro-rule" />
          <span className="hero-intro-sub">
            By The Mark Chocolataria &middot; Bareilly
          </span>
        </div>
      </div>
    </div>
  );
}
