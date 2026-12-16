"use client";

import { useEffect } from "react";

/**
 * Revelado editorial ligado al desplazamiento (scroll scrubbing).
 * No usa estados ocultos de CSS ni esperas: sin JavaScript todo se ve.
 * Mientras el elemento avanza desde el borde inferior a la zona central,
 * progresa su opacidad y su posición.
 */
export default function SectionEntrance() {
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-premium-reveal]")
    );

    document.querySelectorAll<HTMLElement>("[data-section-enter]").forEach((section) => {
      section.classList.remove("section-enter-pending", "section-enter-visible");
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let frame = 0;
    let active = true;

    const update = () => {
      frame = 0;
      if (!active) return;

      const viewport = window.innerHeight;

      items.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const isCard = element.dataset.premiumReveal === "card";

        // Los bloques laterales entran con una pequeña diferencia de posición,
        // pero nunca con un retraso temporal que termine antes de ser vistos.
        const index = isCard
          ? Array.from(element.parentElement?.children ?? []).indexOf(element)
          : 0;
        const stagger = isCard ? Math.min(Math.max(index, 0), 2) * 0.035 : 0;
        const start = viewport * (0.87 - stagger);
        const end = viewport * 0.28;

        const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
        const eased = progress * progress * (3 - 2 * progress);
        const distance = isCard ? 58 : 44;

        // La entrada tarda más recorrido de scroll: empieza más abajo y termina cerca del tercio superior.
        element.style.opacity = (0.25 + eased * 0.75).toFixed(3);
        element.style.transform = `translate3d(0, ${((1 - eased) * distance).toFixed(1)}px, 0)`;
      });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      active = false;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
      items.forEach((element) => {
        element.style.removeProperty("opacity");
        element.style.removeProperty("transform");
      });
    };
  }, []);

  return null;
}
