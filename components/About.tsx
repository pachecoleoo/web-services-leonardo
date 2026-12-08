"use client";

import { useEffect, useRef } from "react";

const qualities = [
  {
    number: "01",
    title: "Diseño",
    description:
      "Experiencias claras, atractivas y coherentes con la identidad de cada marca.",
    color: "#2896a4",
    glow: "rgba(40, 150, 164, 0.32)",
  },
  {
    number: "02",
    title: "Desarrollo",
    description:
      "Tecnología moderna, buen rendimiento y adaptación a todos los dispositivos.",
    color: "#d13439",
    glow: "rgba(209, 52, 57, 0.29)",
  },
  {
    number: "03",
    title: "Estrategia",
    description:
      "Soluciones pensadas para resolver necesidades y alcanzar objetivos reales.",
    color: "#ea743c",
    glow: "rgba(234, 116, 60, 0.32)",
  },
];

export default function About() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = cardsRef.current?.querySelectorAll<HTMLElement>("[data-quality-card]");
    if (!cards) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sobre-mi"
      className="bg-[#f3f2ee] px-6 py-24 text-[#080808] md:px-10 md:py-32 lg:px-16 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[180px_1fr] lg:gap-20">
        <div className="flex items-start gap-4">
          <span className="text-xs font-black text-[#2896a4]">01</span>
          <p className="text-xs font-black uppercase tracking-[0.18em]">
            Sobre mí
          </p>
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
            {qualities.map((quality, index) => (
              <article
                key={quality.number}
                data-quality-card
                className="quality-card relative isolate min-h-[245px] overflow-hidden border-b border-black/15 px-5 py-9 md:min-h-[275px] md:border-b-0 md:border-r md:px-7 md:last:border-r-0"
                style={{ ["--quality-delay" as string]: `${index * 130}ms` }}
              >
                <div
                  aria-hidden="true"
                  className="quality-wash pointer-events-none absolute inset-0 -z-10"
                  style={{
                    background: `linear-gradient(0deg, ${quality.glow} 0%, ${quality.glow} 37%, transparent 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="quality-halo pointer-events-none absolute -bottom-16 left-[12%] -z-10 h-56 w-[78%] rounded-full blur-[48px]"
                  style={{ backgroundColor: quality.glow }}
                />

                <span
                  className="relative text-xs font-bold"
                  style={{ color: quality.color }}
                >
                  {quality.number}
                </span>

                <h3 className="relative mt-16 text-2xl font-bold tracking-tight md:text-3xl">
                  {quality.title}
                </h3>

                <p className="relative mt-4 max-w-sm text-sm leading-relaxed text-black/65 md:text-base">
                  {quality.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        .quality-wash {
          transform: translateY(80%);
          opacity: 0;
          transition:
            transform 1050ms cubic-bezier(0.18, 0.72, 0.18, 1),
            opacity 900ms ease;
          transition-delay: var(--quality-delay);
        }
        .quality-halo {
          transform: translateY(80px) scale(0.7);
          opacity: 0;
          transition:
            transform 1100ms cubic-bezier(0.18, 0.72, 0.18, 1),
            opacity 1000ms ease;
          transition-delay: var(--quality-delay);
        }
        .quality-visible .quality-wash {
          transform: translateY(0);
          opacity: 1;
        }
        .quality-visible .quality-halo {
          transform: translateY(0) scale(1);
          opacity: 1;
        }
        @media (prefers-reduced-motion: reduce) {
          .quality-wash,
          .quality-halo {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
