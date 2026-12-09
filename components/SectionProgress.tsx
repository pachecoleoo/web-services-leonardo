"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "servicios", label: "Servicios" },
  { id: "proceso", label: "Proceso" },
  { id: "tecnologias", label: "Tecnologías" },
  { id: "contacto", label: "Contacto" },
];

export default function SectionProgress() {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let frame = 0;

    const calculate = () => {
      const limit = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const nextProgress = Math.min(100, Math.max(0, (window.scrollY / limit) * 100));
      setProgress(nextProgress);

      const focusLine = window.innerHeight * 0.45;
      let current = 0;
      sections.forEach((section, index) => {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= focusLine) {
          current = index;
        }
      });
      setActiveIndex(current);
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(calculate);
    };

    calculate();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const onDark = [0, 2, 4, 6].includes(activeIndex);

  return (
    <>
      <nav
        aria-label="Progreso y navegación por la página"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:right-6"
      >
        <div className="relative h-40 w-6">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 transition-colors duration-500 ${onDark ? "bg-white/25" : "bg-black/25"}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 w-[2px] -translate-x-1/2 bg-[#2896a4] transition-[height] duration-150"
            style={{ height: `${progress}%` }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2896a4] shadow-[0_0_12px_rgba(40,150,164,.45)] transition-[top] duration-150"
            style={{ top: `${progress}%` }}
          />
          {sections.map((section, index) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-label={`Ir a ${section.label}`}
              aria-current={index === activeIndex ? "location" : undefined}
              title={section.label}
              className="group absolute left-1/2 flex h-5 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              style={{ top: `${(index / (sections.length - 1)) * 100}%` }}
            >
              <span
                className={`h-[3px] w-[3px] rounded-full transition-all duration-300 group-hover:h-[6px] group-hover:w-[6px] group-focus-visible:h-[6px] group-focus-visible:w-[6px] ${index === activeIndex ? "bg-[#2896a4]" : onDark ? "bg-white/55" : "bg-black/50"}`}
              />
            </a>
          ))}
        </div>
      </nav>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] lg:hidden">
        <div className="h-full bg-[#2896a4] transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
    </>
  );
}
