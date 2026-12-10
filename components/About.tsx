"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import SectionNext from "./SectionNext";

const qualities = [
  {
    number: "01",
    title: "Diseño",
    image: "/Fotos/estrategia.png",
    description: "Experiencias claras, atractivas y coherentes con la identidad de cada marca.",
    color: "#2896a4",
    eyebrow: "IDENTIDAD / EXPERIENCIA",
  },
  {
    number: "02",
    title: "Desarrollo",
    image: "",
    description: "Tecnología moderna, buen rendimiento y adaptación a todos los dispositivos.",
    color: "#d13439",
    eyebrow: "CÓDIGO / FUNCIONALIDAD",
  },
  {
    number: "03",
    title: "Estrategia",
    image: "",
    description: "Soluciones pensadas para resolver necesidades y alcanzar objetivos reales.",
    color: "#ea743c",
    eyebrow: "VISIÓN / RESULTADOS",
  },
];

/* Mockups vectoriales integrados: sin dependencias ni imágenes externas. */
function DeviceVisual({ index, accent }: { index: number; accent: string }) {
  return (
    <svg viewBox="0 0 740 430" role="img" aria-label={["Mockup de una interfaz de diseño responsive", "Mockup de una aplicación web en diferentes dispositivos", "Mockup de un panel de análisis y planificación"][index]} className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`screen-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={index === 0 ? "#143a45" : index === 1 ? "#171d2b" : "#322924"} />
          <stop offset="1" stopColor="#0a1118" />
        </linearGradient>
        <linearGradient id={`wash-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={accent} stopOpacity=".88" />
          <stop offset="1" stopColor={accent} stopOpacity=".12" />
        </linearGradient>
        <filter id={`shadow-${index}`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#151515" floodOpacity=".20" />
        </filter>
      </defs>

      {/* Monitor principal */}
      <g filter={`url(#shadow-${index})`}>
        <rect x="125" y="26" width="486" height="307" rx="14" fill="#191c20" />
        <rect x="136" y="38" width="464" height="277" rx="4" fill={`url(#screen-${index})`} />
        <circle cx="368" cy="32" r="2" fill="#737d84" />
        <path d="M333 333 H402 L414 363 H321 Z" fill="#9b9fa3" />
        <rect x="277" y="362" width="182" height="10" rx="5" fill="#bfc1c3" />
      </g>

      {/* Ventana de producto */}
      <rect x="136" y="38" width="464" height="27" fill="#f4f3ef" />
      <circle cx="153" cy="52" r="3" fill="#db5c59" />
      <circle cx="165" cy="52" r="3" fill="#e8b954" />
      <circle cx="177" cy="52" r="3" fill="#6eb9a6" />
      <rect x="205" y="48" width="98" height="7" rx="3" fill="#b9bec3" />
      <rect x="522" y="48" width="58" height="7" rx="3" fill={accent} />
      <rect x="157" y="84" width="422" height="130" rx="5" fill={`url(#wash-${index})`} />
      <circle cx="498" cy="144" r="53" fill="#fff" opacity=".10" />
      <circle cx="530" cy="126" r="33" fill="#fff" opacity=".12" />
      <text x="180" y="122" fill="#fff" fontSize="10" fontWeight="700" letterSpacing="2">LEONARDO / WEB SERVICES</text>
      <text x="180" y="155" fill="#fff" fontSize="26" fontWeight="800">{["Diseño con", "Desarrollo", "Estrategia"][index]}</text>
      <text x="180" y="181" fill="#fff" fontSize="23" fontWeight="800">{["identidad.", "a medida.", "con propósito."][index]}</text>
      <rect x="180" y="193" width="76" height="5" rx="2" fill="#fff" opacity=".75" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={157 + i * 144} y="230" width="131" height="66" rx="4" fill="#f5f3ef" />
          <rect x={169 + i * 144} y="240" width="107" height="23" rx="2" fill={i === 1 ? accent : "#dfe6e8"} opacity={i === 1 ? .8 : 1} />
          <rect x={169 + i * 144} y="271" width="79" height="5" rx="2" fill="#8a959e" />
          <rect x={169 + i * 144} y="281" width="61" height="4" rx="2" fill="#bec4c7" />
        </g>
      ))}

      {/* Tablet lateral */}
      <g filter={`url(#shadow-${index})`} transform="rotate(-7 150 270)">
        <rect x="26" y="172" width="186" height="208" rx="13" fill="#1d2024" />
        <rect x="36" y="183" width="166" height="185" rx="4" fill="#f6f4ef" />
        <rect x="36" y="183" width="166" height="80" rx="4" fill={accent} />
        <rect x="49" y="201" width="93" height="8" rx="3" fill="#fff" opacity=".75" />
        <rect x="49" y="220" width="120" height="6" rx="3" fill="#fff" opacity=".55" />
        <rect x="49" y="275" width="138" height="34" rx="3" fill="#dce7e6" />
        <rect x="49" y="318" width="62" height="37" rx="3" fill="#dce7e6" />
        <rect x="120" y="318" width="67" height="37" rx="3" fill="#c6d5d6" />
      </g>

      {/* Teléfono */}
      <g filter={`url(#shadow-${index})`} transform="rotate(6 590 310)">
        <rect x="546" y="209" width="101" height="199" rx="17" fill="#181c20" />
        <rect x="552" y="219" width="89" height="179" rx="12" fill="#f7f6f1" />
        <rect x="579" y="224" width="35" height="5" rx="2.5" fill="#22272b" />
        <rect x="560" y="245" width="73" height="76" rx="5" fill={accent} />
        <circle cx="614" cy="273" r="17" fill="#fff" opacity=".2" />
        <rect x="565" y="333" width="60" height="6" rx="3" fill="#69757b" />
        <rect x="565" y="348" width="48" height="5" rx="2.5" fill="#b4bbbe" />
        <rect x="565" y="366" width="53" height="15" rx="4" fill={accent} opacity=".8" />
      </g>
    </svg>
  );
}

export default function About() {
  const [active, setActive] = useState(1);
  const touchX = useRef<number | null>(null);
  const select = (next: number) => setActive((next + qualities.length) % qualities.length);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); select(active - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); select(active + 1); }
  };

  return (
    <section id="sobre-mi" className="texture-paper overflow-hidden px-6 pt-24 text-[#080808] md:px-10 md:pt-32 lg:px-16 lg:pt-40">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="mb-14 md:mb-20">
          <div className="relative inline-flex items-center">
            <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
            <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
              <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">01</span>
              <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Sobre mí</span>
            </div>
          </div>
        </div>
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
          Mi objetivo es crear sitios y sistemas que no solo se vean bien,
          sino que también sean claros, funcionales y ayuden a potenciar cada proyecto.
        </p>
      </div>

      <div className="relative mx-auto mt-16 w-full max-w-[1400px] border-t border-black/15 pt-8 md:mt-20 md:pt-12">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-black uppercase tracking-[.2em] text-black/45">Tres pilares / una misma visión</span>
          <span className="text-[11px] font-black tracking-[.15em] text-black/40">{qualities[active].number} / 03</span>
        </div>

        <div
          className="relative mt-3 h-[400px] outline-none sm:h-[500px] lg:h-[560px]"
          role="region"
          aria-roledescription="carrusel"
          aria-label="Diseño, desarrollo y estrategia"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onTouchStart={(event) => { touchX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const delta = event.changedTouches[0]?.clientX - touchX.current;
            if (delta !== undefined && Math.abs(delta) > 45) select(active + (delta < 0 ? 1 : -1));
            touchX.current = null;
          }}
        >
          {qualities.map((quality, index) => {
            const offset = (index - active + qualities.length) % qualities.length;
            const side = offset === 0 ? 0 : offset === 1 ? 1 : -1;
            const isActive = side === 0;
            return (
              <button
                key={quality.number}
                type="button"
                onClick={() => { if (!isActive) select(index); }}
                aria-label={isActive ? `${quality.title}, elemento activo` : `Mostrar ${quality.title}`}
                aria-current={isActive ? "true" : undefined}
                className="absolute left-1/2 top-0 flex w-[min(83vw,610px)] flex-col items-center text-center outline-offset-[-3px] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
                style={{
                  transform: `translateX(calc(-50% + ${side * 87}%)) scale(${isActive ? 1 : .69})`,
                  opacity: isActive ? 1 : .42,
                  filter: isActive ? "none" : "saturate(.65)",
                  zIndex: isActive ? 20 : 10,
                  cursor: isActive ? "default" : "pointer",
                }}
              >
                <div className="relative h-[235px] w-full sm:h-[330px] lg:h-[380px]">
                  <div className="absolute inset-x-[15%] bottom-[8%] h-20 rounded-full opacity-20 blur-[55px]" style={{ backgroundColor: quality.color }} />
                  {quality.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={quality.image}
                      alt={`Mockup de ${quality.title}`}
                      draggable={false}
                      className="relative z-10 h-full w-full object-contain drop-shadow-xl"
                    />
                  ) : (
                    <DeviceVisual index={index} accent={quality.color} />
                  )}
                </div>
                <div className="mt-1 flex w-full items-center gap-3 border-t border-black/20 pt-4 text-left">
                  <span className="text-xs font-black" style={{ color: quality.color }}>{quality.number}</span>
                  <span className="h-px flex-1 bg-black/15" />
                  <span className="text-[10px] font-black uppercase tracking-[.14em] text-black/40">{quality.eyebrow}</span>
                </div>
                <h3 className="mt-3 w-full text-left text-3xl font-black tracking-[-.055em] sm:text-4xl lg:text-5xl">{quality.title}</h3>
                <p className={`mt-3 w-full max-w-lg text-left text-sm leading-relaxed text-black/60 transition-opacity duration-500 sm:text-base ${isActive ? "opacity-100" : "opacity-0"}`}>
                  {quality.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="relative z-30 mx-auto mt-2 flex max-w-[610px] items-center justify-between border-t border-black/15 py-5">
          <button type="button" onClick={() => select(active - 1)} aria-label="Elemento anterior" className="flex h-11 w-11 items-center justify-center border border-black/25 text-xl transition-colors hover:bg-[#080808] hover:text-white">←</button>
          <div className="flex items-center gap-3" aria-label="Seleccionar elemento">
            {qualities.map((quality, index) => (
              <button key={quality.number} type="button" onClick={() => select(index)} aria-label={`Ver ${quality.title}`} aria-current={active === index ? "true" : undefined} className={`h-1.5 transition-all duration-300 ${active === index ? "w-9" : "w-4 bg-black/20 hover:bg-black/45"}`} style={active === index ? { backgroundColor: quality.color } : undefined} />
            ))}
          </div>
          <button type="button" onClick={() => select(active + 1)} aria-label="Elemento siguiente" className="flex h-11 w-11 items-center justify-center border border-black/25 text-xl transition-colors hover:bg-[#080808] hover:text-white">→</button>
        </div>
      </div>

      <SectionNext href="#proyectos" title="Trabajo seleccionado" number="02" />
    </section>
  );
}
