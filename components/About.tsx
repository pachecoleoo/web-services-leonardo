"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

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
  const cardsRef = useRef<HTMLDivElement>(null);
  const [openedCards, setOpenedCards] = useState<number[]>([]);

  useEffect(() => {
    const cards = cardsRef.current?.querySelectorAll<HTMLElement>("[data-quality-card]");
    if (!cards) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      cards.forEach((card) => card.classList.add("quality-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("quality-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sobre-mi"
      className="overflow-hidden bg-[#f3f2ee] px-6 pt-24 text-[#080808] md:px-10 md:pt-32 lg:px-16 lg:pt-40"
    >
      <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[180px_1fr] lg:gap-20">
        <div className="flex items-start gap-4">
          <span className="text-xs font-black text-[#2896a4]">01</span>
          <p className="text-xs font-black uppercase tracking-[0.18em]">Sobre mí</p>
        </div>

        <div>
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

          <div ref={cardsRef} className="mt-20 grid border-t border-black/15 md:grid-cols-3">
            {qualities.map((quality, index) => {
              const expanded = openedCards.includes(index);
              const panelId = `quality-description-${quality.number}`;
              const variables = {
                "--quality-color": quality.color,
                "--quality-glow": quality.glow,
                "--quality-delay": `${index * 110}ms`,
              } as CSSProperties;

              return (
                <article
                  key={quality.number}
                  data-quality-card
                  className={`quality-card relative isolate min-h-[330px] overflow-hidden border-b border-black/15 md:min-h-[390px] md:border-b-0 md:border-r md:last:border-r-0 ${expanded ? "quality-expanded" : ""}`}
                  style={variables}
                >
                  <div aria-hidden="true" className="quality-mist pointer-events-none absolute inset-0 -z-10" />
                  <div aria-hidden="true" className="quality-glow pointer-events-none absolute inset-x-[-20%] bottom-[-18%] -z-10 h-[75%] rounded-full blur-[48px]" />

                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenedCards((current) => current.includes(index) ? current : [...current, index])}
                    className="quality-trigger flex h-full min-h-[330px] w-full flex-col items-start px-5 pb-10 pt-8 text-left md:min-h-[390px] md:px-7"
                  >
                    <span className="flex w-full items-center justify-between">
                      <span className="text-xs font-bold" style={{ color: quality.color }}>
                        {quality.number}
                      </span>
                      <span className="text-lg font-light text-black/50" aria-hidden="true">
                        {expanded ? "✓" : "+"}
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
                        {expanded ? "Información visible" : "Descubrir más"}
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
        .quality-card {
          opacity: 0;
          transform: translateY(65px);
          transition: opacity 750ms ease, transform 850ms cubic-bezier(.18,.75,.2,1);
          transition-delay: var(--quality-delay);
        }
        .quality-card.quality-visible {
          opacity: 1;
          transform: translateY(0);
        }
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
          .quality-card { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
