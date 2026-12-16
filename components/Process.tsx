"use client";

import { useState } from "react";

const steps = [
  {
    number: "01",
    title: "Escucho",
    icon: "/iconos/escucho3.png",
    description:
      "Conozco tu idea, los objetivos del proyecto y las necesidades de tu negocio.",
    color: "#2896a4",
  },
  {
    number: "02",
    title: "Planifico",
    icon: "/iconos/planifico.png",
    description:
      "Definimos la mejor solución, la estructura y el camino que vamos a seguir.",
    color: "#d13439",
  },
  {
    number: "03",
    title: "Desarrollo",
    icon: "/iconos/desarrollo.png",
    description:
      "Diseño y construyo la experiencia digital con foco en calidad y rendimiento.",
    color: "#2896a4",
  },
  {
    number: "04",
    title: "Entrego y acompaño",
    icon: "/iconos/entrego3.png",
    description:
      "Publicamos el proyecto y continúo acompañándote en su funcionamiento y evolución.",
    color: "#ea743c",
  },
];

import SectionNext from "./SectionNext";

export default function Process() {
  const [visibleSteps, setVisibleSteps] = useState(1);

  return (
    <section id="proceso" className="px-5 py-16 text-white md:px-10 md:py-20 lg:px-16 lg:py-24">
      <div data-section-enter className="mx-auto w-full max-w-[1150px]">
        <div className="relative inline-flex items-center">
            <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
            <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
              <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">04</span>
              <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Proceso</span>
            </div>
          </div>

        <div data-premium-reveal="rise" className="mt-14 grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <h2 className="text-[17vw] font-black uppercase leading-[0.82] tracking-[-0.08em] sm:text-[13vw] lg:text-[125px]">
            Así
            <span className="block">
              trabajo<span className="text-[#ea743c]">.</span>
            </span>
          </h2>

          <p className="max-w-xl text-lg leading-relaxed text-white/55 md:text-xl">
            Un proceso simple, claro y transparente para convertir una idea en
            un proyecto digital.
          </p>
        </div>

        <style>{`
          @keyframes process-reveal {
            from { opacity: 0; transform: translateY(25px) scale(.97); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          @media (prefers-reduced-motion: reduce) {
            .process-reveal { animation: none !important; }
          }
        `}</style>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 lg:mt-28">
          <p className="text-xs font-bold uppercase tracking-[.17em] text-white/45">
            Explorá cada etapa del proceso
          </p>
          <span className="text-xs font-black tabular-nums tracking-[.15em] text-[#67c4cd]">
            {String(visibleSteps).padStart(2, "0")} / 04
          </span>
        </div>

        <div className="mt-5 grid border-l border-t border-white/20 md:grid-cols-2 lg:grid-cols-4" aria-label="Etapas del proceso">
          {steps.slice(0, visibleSteps).map((step, index) => {
            const isNewest = index === visibleSteps - 1;
            const hasNext = index < steps.length - 1;
            const canAdvance = isNewest && hasNext;

            return (
              <button
                key={step.number}
                type="button"
                disabled={!canAdvance}
                onClick={() => setVisibleSteps((value) => Math.min(value + 1, steps.length))}
                aria-label={canAdvance ? `Descubrir la siguiente etapa después de ${step.title}` : undefined}
                className={`process-reveal group relative flex min-h-[300px] flex-col overflow-hidden border-b border-r border-white/20 p-7 text-left transition-colors lg:min-h-[390px] ${canAdvance ? "cursor-pointer focus-visible:outline-offset-[-4px]" : "cursor-default"}`}
                style={{ animation: "process-reveal 550ms cubic-bezier(.22,1,.36,1) both" }}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-1 transition-[height] duration-[850ms] ease-[cubic-bezier(.22,1,.36,1)] ${canAdvance ? "group-hover:h-full group-focus-visible:h-full" : ""}`}
                  style={{ backgroundColor: step.color }}
                />

                <div className="relative z-10 flex w-full items-center justify-between">
                  <span className="text-sm font-black transition-colors duration-500 group-hover:text-white" style={{ color: step.color }}>
                    {step.number}
                  </span>
                  {canAdvance ? (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:border-white" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                        <path d="M4 12h15m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  ) : (
                    <span className="h-2.5 w-2.5" style={{ backgroundColor: step.color }} aria-hidden="true" />
                  )}
                </div>
<div className="relative z-10 flex min-h-[110px] flex-1 items-center justify-center px-2 pt-8 pb-4">
  <div className="flex h-20 w-20 items-center justify-center rounded-[22px] border border-white/10 bg-white/[0.045] shadow-[0_10px_30px_rgba(0,0,0,.18)] backdrop-blur-sm transition-all duration-500 group-hover:scale-[1.03] group-hover:bg-white/[0.07] group-hover:border-white/20 sm:h-24 sm:w-24">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={step.icon}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      className="h-10 w-10 object-contain opacity-70 grayscale brightness-0 invert transition-all duration-500 group-hover:opacity-95 sm:h-12 sm:w-12"
    />
  </div>
</div>

                <div className="relative z-10 mt-auto">
                  <h3 className="text-2xl font-black tracking-[-0.035em] lg:text-3xl">{step.title}</h3>
                  <p className="mt-5 text-sm leading-relaxed text-white/50 transition-colors duration-500 group-hover:text-white/80">
                    {step.description}
                  </p>
                  {canAdvance && (
                    <p className="mt-7 text-[10px] font-black uppercase tracking-[.16em] text-white/65 transition-colors group-hover:text-white">
                      Click para continuar →
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {visibleSteps === steps.length && (
          <button
            type="button"
            onClick={() => setVisibleSteps(1)}
            className="mt-6 text-xs font-bold uppercase tracking-[.15em] text-[#67c4cd] underline decoration-[#67c4cd]/40 underline-offset-8 transition-colors hover:text-white"
          >
            ↺ Volver a empezar
          </button>
        )}

        <div className="mt-14 flex items-center gap-4">
          <div className="h-[2px] w-12 bg-[#2896a4]" />
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/40">
            De la idea al lanzamiento
          </p>
        </div>
      </div>
      <SectionNext href="#tecnologias" title="Tecnologías" number="05" light />
    </section>
  );
}
