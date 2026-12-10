"use client";

import { useEffect } from "react";

/**
 * Revelado único por sección. No altera el scroll ni interviene con
 * los controles interactivos. Sin JS, el contenido permanece visible.
 */
export default function SectionEntrance() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section-enter]")
    );
    if (!sections.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      return;
    }

    sections.forEach((section) => section.classList.add("section-enter-pending"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.classList.remove("section-enter-pending");
          element.classList.add("section-enter-visible");
          observer.unobserve(element);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      sections.forEach((section) => {
        section.classList.remove("section-enter-pending");
        section.classList.remove("section-enter-visible");
      });
    };
  }, []);

  return null;
}
