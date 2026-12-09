"use client";

import { useRef, useState, type DragEvent, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";

const technologies = [
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    category: "Framework",
    color: "#080808",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    category: "Frontend",
    color: "#2896a4",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    category: "Lenguaje",
    color: "#d13439",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    category: "Lenguaje",
    color: "#ea743c",
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    category: "Estilos",
    color: "#2896a4",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    category: "Backend",
    color: "#080808",
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
    category: "Base de datos",
    color: "#d13439",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    category: "Base de datos",
    color: "#ea743c",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    category: "Versionado",
    color: "#080808",
  },
  {
    name: "Vercel",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
    category: "Deploy",
    color: "#2896a4",
  },
];

import SectionNext from "./SectionNext";

const initialOrder = [1, 2, 0, 3, 8, 9, 4, 7, 6, 5];
const wideSlots = new Set([2, 3, 8, 9]);
// Distribución geométrica fija: las piezas pueden intercambiar contenido sin desarmar el mosaico.
const slotPlacement = [
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-4 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-3",
  "lg:col-start-4 lg:row-start-3",
  "lg:col-start-1 lg:row-start-4",
  "lg:col-start-2 lg:row-start-4",
  "lg:col-start-3 lg:row-start-4",
  "lg:col-start-1 lg:row-start-5",
];
const accentSlots = new Set([1, 4, 8]);

export default function Technologies() {
  const [order, setOrder] = useState(initialOrder);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [draggingSlot, setDraggingSlot] = useState<number | null>(null);
  const [overSlot, setOverSlot] = useState<number | null>(null);
  const dragged = useRef<number | null>(null);

  const swap = (source: number, destination: number) => {
    if (source === destination) return;

    const updatePositions = () => {
      setOrder((current) => {
        const updated = [...current];
        [updated[source], updated[destination]] = [updated[destination], updated[source]];
        return updated;
      });
    };

    // View Transitions anima el movimiento real de cada pieza entre casilleros.
    // En navegadores sin soporte, el intercambio sigue funcionando.
    const transitionDocument = document as Document & {
      startViewTransition?: (update: () => void) => { finished: Promise<void> };
    };
    if (transitionDocument.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      transitionDocument.startViewTransition(() => flushSync(updatePositions));
    } else {
      updatePositions();
    }
  };

  const chooseSlot = (slot: number) => {
    if (selectedSlot === null) {
      setSelectedSlot(slot);
      return;
    }
    if (selectedSlot !== slot) swap(selectedSlot, slot);
    setSelectedSlot(null);
  };

  const startDrag = (event: DragEvent<HTMLElement>, slot: number) => {
    dragged.current = slot;
    setDraggingSlot(slot);
    setSelectedSlot(null);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(slot));
  };

  const dropOn = (event: DragEvent<HTMLElement>, slot: number) => {
    event.preventDefault();
    const source = dragged.current;
    if (source !== null) swap(source, slot);
    dragged.current = null;
    setDraggingSlot(null);
    setOverSlot(null);
  };

  const finishDrag = () => {
    dragged.current = null;
    setDraggingSlot(null);
    setOverSlot(null);
  };

  const onCardKeyDown = (event: KeyboardEvent<HTMLElement>, slot: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      chooseSlot(slot);
    }
    if (event.key === "Escape") setSelectedSlot(null);
  };

  const renderCard = (slot: number) => (
    <TechnologyCard
      key={slot}
      technology={technologies[order[slot]]}
      index={order[slot]}
      wide={wideSlots.has(slot)}
      placement={slotPlacement[slot]}
      accent={accentSlots.has(slot)}
      selected={selectedSlot === slot}
      dragging={draggingSlot === slot}
      over={overSlot === slot && draggingSlot !== slot}
      onSelect={() => chooseSlot(slot)}
      onKeyDown={(event) => onCardKeyDown(event, slot)}
      onDragStart={(event) => startDrag(event, slot)}
      onDragOver={(event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        setOverSlot(slot);
      }}
      onDragLeave={() => setOverSlot((current) => current === slot ? null : current)}
      onDrop={(event) => dropOn(event, slot)}
      onDragEnd={finishDrag}
    />
  );

  return (
    <section id="tecnologias" className="texture-paper px-6 py-24 text-[#080808] md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="relative inline-flex items-center">
            <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
            <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
              <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">05</span>
              <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Tecnologías</span>
            </div>
          </div>

        <p className="mt-8 text-[11px] font-medium tracking-[.08em] text-black/50">
          Arrastrá una tecnología sobre otra para intercambiarlas. En celular, tocá dos piezas.
        </p>

        <style>{`
          ::view-transition-group(tech-0),
          ::view-transition-group(tech-1),
          ::view-transition-group(tech-2),
          ::view-transition-group(tech-3),
          ::view-transition-group(tech-4),
          ::view-transition-group(tech-5),
          ::view-transition-group(tech-6),
          ::view-transition-group(tech-7),
          ::view-transition-group(tech-8),
          ::view-transition-group(tech-9) {
            animation-duration: 620ms;
            animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
          }
          @media (prefers-reduced-motion: reduce) {
            ::view-transition-group(*) { animation-duration: 0.01ms; }
          }
        `}</style>

        {/* Composición geométrica Bauhaus: líneas gruesas y piezas horizontales / verticales. */}
        <div className="mt-12 grid grid-cols-2 gap-[5px] bg-[#080808] p-[5px] shadow-[12px_12px_0_rgba(234,116,60,.15)] sm:gap-[8px] sm:p-[8px] lg:grid-cols-4 lg:auto-rows-[190px]">
          <div className="col-span-2 flex min-w-0 flex-col justify-center bg-[#ebe8e1] px-6 py-12 sm:px-9 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:px-9 lg:py-8">
            <h2 className="max-w-3xl break-words text-[clamp(2.9rem,7vw,5.2rem)] font-black uppercase leading-[0.88] tracking-[-0.075em] lg:text-[clamp(2.7rem,4.3vw,4.9rem)]">
              Herramientas para crear soluciones que{" "}
              <span className="text-[#ea743c]">funcionan.</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-black/55 md:text-lg">
              Selecciono las tecnologías adecuadas de acuerdo con las
              necesidades, características y objetivos de cada proyecto.
            </p>
            <div className="mt-9 flex items-center gap-4">
              <div className="h-[2px] w-12 shrink-0 bg-[#2896a4]" />
              <p className="text-xs font-black uppercase tracking-[0.16em]">
                Tecnología con propósito
              </p>
            </div>
          </div>

          {Array.from({ length: 10 }, (_, slot) => renderCard(slot))}

          <div aria-hidden="true" className="col-span-2 flex items-center justify-between overflow-hidden bg-[#e3b52d] px-6 py-8 lg:col-start-3 lg:row-start-5">
            <span className="text-[clamp(2.5rem,5vw,5rem)] font-black uppercase leading-none tracking-[-.08em] text-[#080808]">CREAR</span>
            <span className="text-[clamp(3rem,6vw,6rem)] font-black leading-none text-[#080808]">↗</span>
          </div>
        </div>
      </div>
      <SectionNext href="#contacto" title="Contacto" number="06" />
    </section>
  );
}

type Technology = (typeof technologies)[number];

type CardProps = {
  technology: Technology;
  index: number;
  wide: boolean;
  placement: string;
  accent: boolean;
  selected: boolean;
  dragging: boolean;
  over: boolean;
  onSelect: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
  onDragStart: (event: DragEvent<HTMLElement>) => void;
  onDragOver: (event: DragEvent<HTMLElement>) => void;
  onDragLeave: () => void;
  onDrop: (event: DragEvent<HTMLElement>) => void;
  onDragEnd: () => void;
};

function TechnologyCard({
  technology,
  index,
  wide,
  placement,
  accent,
  selected,
  dragging,
  over,
  onSelect,
  onKeyDown,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
}: CardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`${technology.name}. Seleccionar para intercambiar su posición con otra tecnología.`}
      aria-pressed={selected}
      draggable
      style={{ viewTransitionName: `tech-${index}` }}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`group relative flex min-h-[168px] cursor-grab select-none flex-col justify-between overflow-hidden p-5 transition-[opacity,box-shadow] duration-200 active:cursor-grabbing sm:min-h-[195px] sm:p-7 lg:min-h-0 ${wide ? "col-span-2" : ""} ${placement} ${accent ? "bg-[#2896a4] text-white" : "bg-[#ebe8e1] text-[#080808]"} ${selected || over ? "z-10 ring-4 ring-inset ring-[#e3b52d]" : ""} ${dragging ? "opacity-40" : ""}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
        style={{ backgroundColor: accent ? "#080808" : technology.color }}
      />

      <div className="pointer-events-none relative z-10 flex items-center justify-between">
        <span className={`text-[10px] font-black transition-colors duration-500 group-hover:text-white/60 ${accent ? "text-white/75" : "text-black/35"}`}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="h-2.5 w-2.5 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white"
          style={{ backgroundColor: accent ? "#ffffff" : technology.color }}
        />
      </div>

      <div className={`pointer-events-none relative z-10 mt-6 ${wide ? "sm:flex sm:items-end sm:justify-between sm:gap-5" : ""}`}>
        <div className="mb-3 flex h-11 w-11 items-center justify-center sm:mb-4 sm:h-14 sm:w-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={technology.icon}
            alt=""
            aria-hidden="true"
            loading="lazy"
            draggable={false}
            className={`h-10 w-10 object-contain transition-[filter,transform] duration-[850ms] ease-out group-hover:scale-105 group-hover:brightness-0 group-hover:invert sm:h-12 sm:w-12 ${accent ? "brightness-0 invert" : ""}`}
          />
        </div>
        <div>
          <h3 className="text-lg font-black tracking-tight transition-colors duration-500 group-hover:text-white sm:text-2xl">
            {technology.name}
          </h3>
          <p className={`mt-1 text-[10px] font-bold uppercase tracking-[0.13em] transition-colors duration-500 group-hover:text-white/65 ${accent ? "text-white/70" : "text-black/40"}`}>
            {technology.category}
          </p>
        </div>
      </div>
    </article>
  );
}
