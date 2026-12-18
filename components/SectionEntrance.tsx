"use client";

import { useEffect } from "react";

type RevealItem = {
  element: HTMLElement;
  isCard: boolean;
  stagger: number;
  current: number;
};

/**
 * Aparición progresiva mientras se desplaza la página:
 * los contenidos se incorporan desde abajo, con un leve escalado e inercia.
 * Nada depende de opacity:0; sin JS o con reduced motion todo es visible.
 */
export default function SectionEntrance() {
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-section-enter]").forEach((section) => {
      section.classList.remove("section-enter-pending", "section-enter-visible");
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items: RevealItem[] = Array.from(
      document.querySelectorAll<HTMLElement>("[data-premium-reveal]")
    ).map((element) => {
      const isCard = element.dataset.premiumReveal === "card";
      const index = isCard
        ? Array.from(element.parentElement?.children ?? []).indexOf(element)
        : 0;

      return {
        element,
        isCard,
        stagger: isCard ? Math.min(Math.max(index, 0), 2) * 0.045 : 0,
        current: 1,
      };
    });

    let frame = 0;
    let running = true;
    const targets = new Map<HTMLElement, number>();

    const measure = () => {
      const viewport = window.innerHeight;
      items.forEach((item) => {
        const rect = item.element.getBoundingClientRect();

        // Animación perceptible desde abajo hasta la mitad alta de la pantalla.
        const start = viewport * (0.96 - item.stagger);
        const end = viewport * 0.34;
        const linear = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
        const eased = linear * linear * (3 - 2 * linear);
        targets.set(item.element, eased);
      });
    };

    const tick = () => {
      frame = 0;
      if (!running) return;

      let stillMoving = false;
      items.forEach((item) => {
        const target = targets.get(item.element) ?? 1;
        const delta = target - item.current;

        // Micro-inercia: el elemento termina de asentarse después del scroll.
        item.current += Math.abs(delta) < 0.002 ? delta : delta * 0.16;
        if (Math.abs(target - item.current) > 0.002) stillMoving = true;

        const p = item.current;
        const distance = item.isCard ? 76 : 58;
        const scale = item.isCard ? 0.965 : 0.98;
        const y = (1 - p) * distance;
        const s = scale + (1 - scale) * p;
        item.element.style.opacity = (0.55 + p * 0.45).toFixed(3);
        item.element.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
      });

      if (stillMoving) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measure();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Calcular estado inicial sin flash de contenido ni invisibilidad.
    measure();
    items.forEach((item) => {
      item.current = targets.get(item.element) ?? 1;
    });
    tick();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      running = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      items.forEach(({ element }) => {
        element.style.removeProperty("opacity");
        element.style.removeProperty("transform");
      });
    };
  }, []);

  return null;
}
