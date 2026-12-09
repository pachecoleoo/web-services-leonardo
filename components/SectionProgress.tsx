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
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const calculate = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      setProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));

      const target = window.innerHeight * 0.45;
      let current = 0;
      sections.forEach((section, index) => {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= target) current = index;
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

  const dark = [0, 2, 4, 6].includes(activeIndex);

  return (
    <>
      <nav
        aria-label="Navegación por secciones"
        className={`pointer-events-auto fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 rounded-2xl border px-3 py-5 backdrop-blur-xl transition-colors duration-500 lg:block xl:right-5 ${dark ? "border-white/15 bg-[#080808]/65 text-white" : "border-black/10 bg-[#f3f2ee]/85 text-[#080808]"}`}
      >
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end gap-[17px]">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-label={`Ir a ${section.label}`}
                aria-current={activeIndex === index ? "location" : undefined}
                title={section.label}
                className={`group flex min-h-4 items-center justify-end gap-2 transition-opacity duration-300 ${activeIndex === index ? "opacity-100" : "opacity-60 hover:opacity-100"}`}
              >
                <span className={`max-w-0 overflow-hidden whitespace-nowrap text-[10px] font-bold uppercase tracking-[.12em] transition-all duration-300 group-hover:max-w-28 group-focus-visible:max-w-28 ${activeIndex === index ? "max-w-28" : ""}`}>
                  {section.label}
                </span>
                <span className={`h-[3px] shrink-0 rounded-full transition-all duration-300 ${activeIndex === index ? "w-7 bg-[#56c4cf]" : dark ? "w-3 bg-white/55" : "w-3 bg-black/50"}`} />
              </a>
            ))}
          </div>
          <div className={`relative h-[229px] w-px overflow-hidden ${dark ? "bg-white/20" : "bg-black/15"}`}>
            <div className="absolute left-0 top-0 w-full bg-[#2896a4] transition-[height] duration-150" style={{ height: `${progress}%` }} />
          </div>
        </div>
        <div className="mt-4 text-right text-[9px] font-bold tabular-nums tracking-[.18em] opacity-65">
          {String(activeIndex + 1).padStart(2, "0")} / 07
        </div>
      </nav>

      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent lg:hidden">
        <div className="h-full bg-[#2896a4] transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
    </>
  );
}
