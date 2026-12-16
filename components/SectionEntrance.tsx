"use client";

import { useEffect } from "react";

/**
 * Motion editorial de una sola pasada.
 * Ningún elemento queda oculto esperando al observer: primero contenido,
 * después animación (mejora progresiva).
 */
export default function SectionEntrance() {
  useEffect(() => {
    // Elimina clases de versiones anteriores para evitar regresiones de opacidad.
    document.querySelectorAll<HTMLElement>("[data-section-enter]").forEach((section) => {
      section.classList.remove("section-enter-pending", "section-enter-visible");
    });

    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-premium-reveal]")
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);

          // Soporte progresivo; falla abierta sin ocultar texto, imágenes ni botones.
          if (typeof element.animate !== "function") return;

          const isCard = element.dataset.premiumReveal === "card";
          const index = isCard
            ? Array.from(element.parentElement?.children ?? []).indexOf(element)
            : 0;
          const delay = isCard ? Math.min(Math.max(index, 0) * 100, 240) : 0;

          element.animate(
            [
              {
                opacity: 0.82,
                transform: isCard ? "translate3d(0, 25px, 0) scale(.988)" : "translate3d(0, 20px, 0)",
              },
              { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
            ],
            {
              duration: isCard ? 850 : 740,
              delay,
              easing: "cubic-bezier(.22, 1, .36, 1)",
              fill: "none",
              iterations: 1,
            }
          );
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
