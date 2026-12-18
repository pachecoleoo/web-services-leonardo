"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Scroll con inercia, sin tocar el scroll nativo en táctiles ni movimiento reducido. */
export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: { offset: -88 },
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
