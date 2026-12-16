"use client";

import { useEffect } from "react";

/**
 * Animación progresiva que nunca oculta contenido.
 * Si IntersectionObserver falla, la sección sigue siendo visible.
 */
export default function SectionEntrance() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section-enter]")
    );
    if (!sections.length) return;

    // Limpieza de estilos/clases usados en versiones anteriores.
    sections.forEach((section) => {
      section.classList.remove("section-enter-pending", "section-enter-visible");
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const section = entry.target as HTMLElement;
          observer.unobserve(section);

          // Nunca animamos desde opacity: 0, y no dejamos estilos persistentes.
          section.animate(
            [
              { opacity: 0.94, transform: "translateY(12px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 650,
              easing: "cubic-bezier(.22,1,.36,1)",
              iterations: 1,
            }
          );
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -5% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      sections.forEach((section) => {
        section.classList.remove("section-enter-pending", "section-enter-visible");
      });
    };
  }, []);

  return null;
}
