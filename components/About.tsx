"use client";

import { useState, type CSSProperties } from "react";

const qualities = [
  {
    number: "01",
    title: "Diseño",
    description:
      "Experiencias claras, atractivas y coherentes con la identidad de cada marca.",
    color: "#2896a4",
    glow: "rgba(40, 150, 164, .42)",
  },
  {
    number: "02",
    title: "Desarrollo",
    description:
      "Tecnología moderna, buen rendimiento y adaptación a todos los dispositivos.",
    color: "#d13439",
    glow: "rgba(209, 52, 57, .40)",
  },
  {
    number: "03",
    title: "Estrategia",
    description:
      "Soluciones pensadas para resolver necesidades y alcanzar objetivos reales.",
    color: "#ea743c",
    glow: "rgba(234, 116, 60, .43)",
  },
];

export default function About() {
  const [openedCards, setOpenedCards] = useState<number[]>([]);

  return (
    <section
      id="sobre-mi"
      className="texture-paper overflow-hidden px-6 pt-24 text-[#080808] md:px-10 md:pt-32 lg:px-16 lg:pt-40"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <div>
          <div className="relative mb-14 inline-flex min-h-[75px] items-center px-7 py-5 md:mb-20 md:px-9">
            <svg
              aria-hidden="true"
              viewBox="0 0 260 95"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <path
                d="M16 29 C31 5 67 15 90 7 C121 -4 142 14 170 10 C205 5 222 19 236 35 C253 54 242 73 214 78 C182 86 154 77 132 87 C101 100 78 85 51 86 C20 86 2 66 10 48 C12 41 11 35 16 29Z"
                fill="#2896a4"
                fillOpacity=".24"
              />
              <path
                d="M24 33 C41 15 67 19 96 13 C125 8 148 22 173 18 C205 12 225 27 233 42 C242 58 223 75 197 75 C174 75 157 80 131 83 C98 87 78 77 51 79 C29 80 14 64 19 48 C20 42 20 38 24 33Z"
                fill="#d6a58e"
                fillOpacity=".18"
              />
              <path
                d="M35 76 C74 82 95 73 131 79 C160 84 190 76 210 72"
                fill="none"
                stroke="#2896a4"
                strokeOpacity=".55"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="relative inline-flex items-center gap-4">
              <span className="border-r border-[#080808]/30 pr-4 text-xs font-black text-[#168795]">01</span>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#080808]">Sobre mí</span>
            </span>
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
            sino que también sean claros, funcionales y ayuden a potenciar cada
            proyecto.
          </p>

          <div className="mt-20 grid border-t border-black/15 md:grid-cols-3">
            {qualities.map((quality, index) => {
              const expanded = openedCards.includes(index);
              const panelId = `quality-description-${quality.number}`;
              const variables = {
                "--quality-color": quality.color,
                "--quality-glow": quality.glow,
              } as CSSProperties;

              return (
                <article
                  key={quality.number}
                  className={`quality-card relative isolate min-h-[330px] overflow-hidden border-b border-black/15 md:min-h-[390px] md:border-b-0 md:border-r md:last:border-r-0 ${expanded ? "quality-expanded" : ""}`}
                  style={variables}
                >
                  <div aria-hidden="true" className="quality-mist pointer-events-none absolute inset-0 -z-10" />
                  <div aria-hidden="true" className="quality-glow pointer-events-none absolute inset-x-[-20%] bottom-[-18%] -z-10 h-[75%] rounded-full blur-[48px]" />

                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenedCards((current) => current.includes(index) ? current.filter((card) => card !== index) : [...current, index])}
                    className="quality-trigger flex h-full min-h-[330px] w-full flex-col items-start px-5 pb-10 pt-8 text-left md:min-h-[390px] md:px-7"
                  >
                    <span className="flex w-full items-center justify-between">
                      <span className="text-xs font-bold" style={{ color: quality.color }}>
                        {quality.number}
                      </span>
                      <span className="text-lg font-light text-black/50" aria-hidden="true">
                        {expanded ? "−" : "+"}
                      </span>
                    </span>

                    <span className="quality-copy mt-auto block w-full">
                      <span className="quality-title block text-2xl font-bold tracking-tight md:text-3xl">
                        {quality.title}
                      </span>
                      <span
                        id={panelId}
                        className="quality-description block max-w-sm overflow-hidden text-sm leading-relaxed text-black/70 md:text-base"
                        aria-hidden={!expanded}
                      >
                        <span className="block pt-4">{quality.description}</span>
                      </span>
                      <span className="quality-hint mt-4 block text-[10px] font-medium uppercase tracking-[.14em] text-black/40">
                        {expanded ? "Cerrar" : "Descubrir más"}
                      </span>
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .quality-mist {
          background: linear-gradient(to top, var(--quality-glow) 0%, var(--quality-glow) 25%, transparent 93%);
          opacity: 0;
          transform: translateY(88%);
          transition: transform 1050ms cubic-bezier(.16,.78,.22,1), opacity 850ms ease;
        }
        .quality-glow {
          background: var(--quality-color);
          opacity: 0;
          transform: translateY(100%) scale(.75);
          transition: transform 1050ms cubic-bezier(.16,.78,.22,1), opacity 900ms ease;
        }
        .quality-card:hover .quality-mist,
        .quality-card:focus-within .quality-mist,
        .quality-expanded .quality-mist {
          transform: translateY(0);
          opacity: .8;
        }
        .quality-card:hover .quality-glow,
        .quality-card:focus-within .quality-glow,
        .quality-expanded .quality-glow {
          transform: translateY(0) scale(1);
          opacity: .16;
        }
        .quality-copy { transition: transform 550ms cubic-bezier(.2,.8,.2,1); }
        .quality-expanded .quality-copy { transform: translateY(-8px); }
        .quality-title { transition: transform 550ms cubic-bezier(.2,.8,.2,1); }
        .quality-expanded .quality-title { transform: translateY(-4px); }
        .quality-description {
          max-height: 0;
          opacity: 0;
          transform: translateY(12px);
          visibility: hidden;
          transition: max-height 550ms ease, opacity 450ms ease, transform 550ms ease, visibility 0s 550ms;
        }
        .quality-expanded .quality-description {
          max-height: 180px;
          opacity: 1;
          transform: translateY(0);
          visibility: visible;
          transition: max-height 550ms ease, opacity 450ms ease, transform 550ms ease, visibility 0s;
        }
        .quality-hint { transition: opacity 300ms ease; }
        @media (prefers-reduced-motion: reduce) {
          .quality-card, .quality-mist, .quality-glow, .quality-copy, .quality-title, .quality-description, .quality-hint {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
