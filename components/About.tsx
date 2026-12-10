"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import SectionNext from "./SectionNext";

const qualities = [
  {
    number: "01",
    title: "Diseño",
    description: "Experiencias digitales que se sienten propias. Identidad, claridad y detalle en cada pantalla.",
    color: "#2896a4",
    eyebrow: "IDENTIDAD / EXPERIENCIA",
    images: ["/Fotos/diseño.png", "/Fotos/diseño.webp", "/Fotos/diseño.jpeg", "/Fotos/diseño.jpg", "/Fotos/diseno.png", "/Fotos/diseno.webp"],
  },
  {
    number: "02",
    title: "Desarrollo",
    description: "Ideas convertidas en productos reales: tecnología sólida, rendimiento y soluciones que funcionan.",
    color: "#d13439",
    eyebrow: "CÓDIGO / FUNCIONALIDAD",
    images: ["/Fotos/desarrollo.png", "/Fotos/desarrollo.webp", "/Fotos/desarrollo.jpeg", "/Fotos/desarrollo.jpg", "/Fotos/desarrollo.JPG"],
  },
  {
    number: "03",
    title: "Estrategia",
    description: "Cada decisión tiene un propósito. Analizamos, planificamos y construimos para generar resultados.",
    color: "#ea743c",
    eyebrow: "VISIÓN / RESULTADOS",
    images: ["/Fotos/estrategia.png", "/Fotos/estrategia.webp", "/Fotos/estrategia.jpeg", "/Fotos/estrategia.jpg", "/Fotos/estrategia.JPG"],
  },
];

/** Prueba formatos habituales: los mockups pueden estar guardados como PNG, WebP o JPEG. */
function Mockup({ images, title }: { images: string[]; title: string }) {
  const [candidate, setCandidate] = useState(0);
  if (candidate >= images.length) {
    return (
      <div className="flex h-full w-full items-center justify-center" aria-label={`Imagen de ${title} pendiente`}>
        <div className="flex flex-col items-center gap-3 text-black/25">
          <span className="text-[clamp(3rem,8vw,7rem)] font-black uppercase tracking-[-.09em]">{title}</span>
          <span className="text-[10px] font-black uppercase tracking-[.2em]">Mockup por incorporar</span>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={images[candidate]}
      alt={`Mockup de ${title}`}
      draggable={false}
      loading="lazy"
      onError={() => setCandidate((i) => i + 1)}
      className="h-full w-full select-none object-contain"
    />
  );
}

export default function About() {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const change = (next: number) => setActive((next + qualities.length) % qualities.length);
  const previous = (active + qualities.length - 1) % qualities.length;
  const next = (active + 1) % qualities.length;
  const current = qualities[active];

  const handleKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); change(active - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); change(active + 1); }
  };

  return (
    <section id="sobre-mi" className="texture-paper overflow-hidden px-6 pt-24 text-[#080808] md:px-10 md:pt-32 lg:px-16 lg:pt-40">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="relative inline-flex items-center">
          <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
          <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
            <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">01</span>
            <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Sobre mí</span>
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          <p className="mb-2 text-lg font-bold md:text-xl">Hola, soy</p>
          <h2 className="text-[20vw] font-black leading-[0.82] tracking-[-0.08em] sm:text-[17vw] lg:text-[145px]">
            Leonardo<span className="text-[#ea743c]">.</span>
          </h2>
          <p className="mt-12 max-w-5xl text-2xl font-semibold leading-[1.15] tracking-[-0.035em] sm:text-3xl md:text-4xl lg:text-5xl">
            Diseño y desarrollo soluciones digitales que combinan{" "}
            <span className="text-[#2896a4]">estrategia</span>, identidad y{" "}
            <span className="text-[#d13439]">tecnología</span>.
          </p>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-black/60 md:text-lg">
            Mi objetivo es crear sitios y sistemas que no solo se vean bien, sino que también sean claros,
            funcionales y ayuden a potenciar cada proyecto.
          </p>
        </div>
      </div>

      {/* Presentación editorial: sin tarjetas ni bordes alrededor de los mockups. */}
      <div className="relative mx-auto mt-20 w-full max-w-[1450px] border-t border-black/15 pt-6 md:mt-28">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[10px] font-black uppercase tracking-[.22em] text-black/45">LO QUE GUÍA CADA PROYECTO</span>
          <span className="text-[11px] font-black tabular-nums tracking-[.2em] text-black/40">{current.number} <span className="text-black/25">/ 03</span></span>
        </div>

        <div
          role="region"
          aria-label="Carrusel de diseño, desarrollo y estrategia"
          aria-roledescription="carrusel"
          tabIndex={0}
          onKeyDown={handleKeys}
          onTouchStart={(event) => { touchX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const delta = event.changedTouches[0]?.clientX - touchX.current;
            if (delta !== undefined && Math.abs(delta) > 50) change(active + (delta < 0 ? 1 : -1));
            touchX.current = null;
          }}
          className="relative mt-5 h-[290px] outline-none sm:h-[420px] lg:h-[490px]"
        >
          {qualities.map((quality, index) => {
            const side = index === active ? 0 : index === next ? 1 : -1;
            const selected = side === 0;
            return (
              <button
                key={quality.number}
                type="button"
                onClick={() => { if (!selected) change(index); }}
                aria-label={selected ? `${quality.title}: elemento activo` : `Mostrar ${quality.title}`}
                aria-current={selected ? "true" : undefined}
                tabIndex={selected ? -1 : 0}
                className="absolute left-1/2 top-0 h-full w-[min(88vw,800px)] appearance-none border-0 bg-transparent p-0 outline-offset-[-6px] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none sm:w-[min(76vw,800px)]"
                style={{
                  transform: `translateX(calc(-50% + ${side * 78}%)) scale(${selected ? 1 : .7})`,
                  opacity: selected ? 1 : .23,
                  filter: selected ? "none" : "saturate(.7) blur(1px)",
                  zIndex: selected ? 20 : 10,
                  cursor: selected ? "default" : "pointer",
                }}
              >
                <Mockup images={quality.images} title={quality.title} />
              </button>
            );
          })}
        </div>

        <div className="relative z-30 mx-auto mt-3 flex w-full max-w-[1080px] flex-col gap-6 border-t border-black/20 pt-6 sm:mt-0 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black" style={{ color: current.color }}>{current.number}</span>
              <span className="h-px w-9 bg-black/20" />
              <span className="text-[10px] font-black uppercase tracking-[.17em] text-black/45">{current.eyebrow}</span>
            </div>
            <h3 aria-live="polite" className="mt-3 text-[clamp(2.6rem,5vw,5rem)] font-black leading-[.95] tracking-[-.065em]">{current.title}<span style={{ color: current.color }}>.</span></h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-black/60 sm:text-base">{current.description}</p>
          </div>
          <div className="flex shrink-0 items-center justify-between gap-5 sm:justify-end">
            <button type="button" onClick={() => change(previous)} aria-label={`Anterior: ${qualities[previous].title}`} className="flex h-12 w-12 items-center justify-center rounded-full border border-black/25 text-xl transition-colors hover:border-black hover:bg-[#080808] hover:text-white">←</button>
            <div className="flex items-center gap-2.5">
              {qualities.map((quality, index) => (
                <button
                  key={quality.number}
                  type="button"
                  onClick={() => change(index)}
                  aria-label={`Ver ${quality.title}`}
                  aria-current={active === index ? "true" : undefined}
                  className={`h-[3px] transition-all duration-300 ${active === index ? "w-9" : "w-4 bg-black/20 hover:bg-black/45"}`}
                  style={active === index ? { backgroundColor: quality.color } : undefined}
                />
              ))}
            </div>
            <button type="button" onClick={() => change(next)} aria-label={`Siguiente: ${qualities[next].title}`} className="flex h-12 w-12 items-center justify-center rounded-full border border-black/25 text-xl transition-colors hover:border-black hover:bg-[#080808] hover:text-white">→</button>
          </div>
        </div>
        <div className="mx-auto mt-7 flex max-w-[1080px] justify-between border-t border-black/10 py-4 text-[10px] font-bold uppercase tracking-[.13em] text-black/35">
          <button type="button" onClick={() => change(previous)} className="transition-colors hover:text-[#080808]">← {qualities[previous].title}</button>
          <span className="hidden sm:inline">DESLIZÁ O EXPLORÁ</span>
          <button type="button" onClick={() => change(next)} className="transition-colors hover:text-[#080808]">{qualities[next].title} →</button>
        </div>
      </div>
      <SectionNext href="#proyectos" title="Trabajo seleccionado" number="02" />
    </section>
  );
}
