"use client";

import { useEffect, useRef, useState } from "react";
import SectionNext from "./SectionNext";

const qualities = [
  {
    number: "01",
    title: "Diseño",
    description: "Experiencias digitales que se sienten propias. Identidad, claridad y detalle en cada pantalla.",
    color: "#2896a4",
    eyebrow: "IDENTIDAD / EXPERIENCIA",
    images: ["/Fotos/desarrollo.png"],
  },    
  {
    number: "02",
    title: "Desarrollo",
    description: "Ideas convertidas en productos reales: tecnología sólida, rendimiento y soluciones que funcionan.",
    color: "#d13439",
    eyebrow: "CÓDIGO / FUNCIONALIDAD",
    images: [ "/Fotos/programacionfondo.png", "/Fotos/programacionChat.png", "/Fotos/desarrollo.png", "/Fotos/desarrollo.jpeg"],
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

function Mockup({ images, title }: { images: string[]; title: string }) {
  const [candidate, setCandidate] = useState(0);

  if (candidate >= images.length) {
    return (
      <span className="text-[11px] font-bold uppercase tracking-[.18em] text-white/30">
        {title}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={images[candidate]}
      alt={`Mockup de ${title}`}
      loading="lazy"
      draggable={false}
      onError={() => setCandidate((i) => i + 1)}
      className="h-full w-full object-contain"
    />
  );
}

function QualityRow({ quality, index }: { quality: (typeof qualities)[number]; index: number }) {
  const rowRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(index === 0);

  useEffect(() => {
    if (index === 0) return;
    const element = rowRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -5% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [index]);

  return (
    <article
      ref={rowRef}
      className="group relative grid min-h-[265px] items-center gap-5 overflow-hidden border-b border-white/15 py-8 sm:min-h-[310px] md:min-h-[365px] md:grid-cols-[58px_minmax(0,1fr)_minmax(0,1.05fr)] md:gap-8 md:py-12"
    >
      <span
        className={`self-start pt-1 text-xs font-black transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 md:self-center ${visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
        style={{ color: quality.color }}
      >
        {quality.number}
      </span>

      <div className={`relative z-10 max-w-[480px] transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[.17em] text-white/45">
          {quality.eyebrow}
        </p>
        <h3 className="text-[clamp(2.5rem,4vw,4.5rem)] font-black leading-[.92] tracking-[-.065em]">
          {quality.title}<span style={{ color: quality.color }}>.</span>
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65 md:text-base">
          {quality.description}
        </p>
      </div>

      <div className={`relative flex h-[170px] w-full items-center justify-center overflow-visible transition-all delay-100 duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 sm:h-[225px] md:h-[250px] ${visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-12 scale-[.94] opacity-0"}`}>
        <div
          aria-hidden="true"
          className="absolute inset-x-[23%] bottom-[12%] h-16 rounded-full opacity-[.09] blur-[42px] transition-opacity duration-500 group-hover:opacity-[.17]"
          style={{ backgroundColor: quality.color }}
        />
        <div className="relative h-full w-full transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:-translate-y-1.5">
          <Mockup images={quality.images} title={quality.title} />
        </div>
      </div>
    </article>
  );
}

export default function About() {
  return (
    <section id="sobre-mi" className="overflow-hidden px-5 pt-16 text-white md:px-10 md:pt-20 lg:px-16 lg:pt-24">
      <div data-section-enter className="mx-auto w-full max-w-[1150px]">
        <div className="relative inline-flex items-center">
          <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
          <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
            <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">01</span>
            <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Sobre mí</span>
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          <p className="mb-2 text-lg font-bold md:text-xl">Hola, soy</p>
          <h2 className="w-full max-w-[850px]">
            <span className="sr-only">Leonardo</span>
            {/* Logo horizontal original, sin fondo ni modificaciones gráficas. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Fotos/leonardo_recto_nuevo.svg"
              alt=""
              className="block h-auto w-[min(90vw,850px)] max-w-full object-contain object-left"
            />
          </h2>
          <p className="mt-12 max-w-5xl text-2xl font-semibold leading-[1.15] tracking-[-0.035em] sm:text-3xl md:text-4xl lg:text-5xl">
            Diseño y desarrollo soluciones digitales que combinan{" "}
            <span className="text-[#2896a4]">estrategia</span>, identidad y{" "}
            <span className="text-[#d13439]">tecnología</span>.
          </p>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Mi objetivo es crear sitios y sistemas que no solo se vean bien, sino que también sean claros,
            funcionales y ayuden a potenciar cada proyecto.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-[1150px] md:mt-24">
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <p className="text-[10px] font-black uppercase tracking-[.2em] text-white/80">
            Tres pilares. Una misma visión.
          </p>
          <span className="text-[10px] font-bold tracking-[.12em] text-white/40">01 — 03</span>
        </div>

        <div>
          {qualities.map((quality, index) => (
            <QualityRow key={quality.number} quality={quality} index={index} />
          ))}
        </div>
      </div>
      <SectionNext href="#proyectos" title="Trabajo seleccionado" number="02" />
    </section>
  );
}
