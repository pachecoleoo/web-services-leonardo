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
        aria-label="Avance entre secciones"
        className={`fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 transition-colors duration-500 lg:flex xl:right-7 ${onDark ? "text-white" : "text-[#080808]"}`}
      >
        <span
          aria-live="off"
          className="text-[11px] font-bold tracking-[.14em] tabular-nums"
          title={sections[activeIndex].label}
        >
          <span className="text-[#2896a4]">{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className={onDark ? "text-white/45" : "text-black/40"}> / 07</span>
        </span>
        <span aria-hidden="true" className={`h-9 w-px ${onDark ? "bg-white/30" : "bg-black/25"}`} />
        <a
          href={activeIndex === sections.length - 1 ? "#inicio" : `#${sections[activeIndex + 1].id}`}
          aria-label={activeIndex === sections.length - 1 ? "Volver al inicio" : `Ir a ${sections[activeIndex + 1].label}`}
          title={activeIndex === sections.length - 1 ? "Volver al inicio" : `Siguiente: ${sections[activeIndex + 1].label}`}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 hover:translate-y-1 focus-visible:translate-y-1"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-[18px] w-[18px] ${activeIndex === sections.length - 1 ? "rotate-180" : ""}`}
          >
            <path d="M12 4v16m0 0-5-5m5 5 5-5" />
          </svg>
        </a>
      </nav>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] lg:hidden">
        <div className="h-full bg-[#2896a4] transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
    </>
  );
}
