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

const initialOrder = [1, 2, 0, 6, 3, 8, 9, 4, 7, 5];
const wideSlots = new Set([4, 9]);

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

        {/* El título permanece fijo; las diez piezas se intercambian sin dejar huecos. */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-black/15 bg-black/15 lg:grid-cols-4 lg:auto-rows-[240px]">
          <div className="col-span-2 flex min-w-0 flex-col justify-center bg-[#f3f2ee] px-6 py-12 sm:px-9 lg:row-span-2 lg:px-10 lg:py-8">
            <h2 className="max-w-3xl break-words text-[clamp(2.9rem,7vw,5.2rem)] font-black uppercase leading-[0.88] tracking-[-0.075em] lg:text-[clamp(3.2rem,4.9vw,5.2rem)]">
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

          {/* Las posiciones mantienen su geometría; se intercambia su contenido. */}
          {Array.from({ length: 10 }, (_, slot) => renderCard(slot))}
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
      className={`group relative flex min-h-[168px] cursor-grab select-none flex-col justify-between overflow-hidden bg-[#f3f2ee] p-5 transition-[opacity,box-shadow] duration-200 active:cursor-grabbing sm:min-h-[195px] sm:p-7 lg:min-h-0 ${wide ? "col-span-2" : ""} ${selected || over ? "z-10 ring-2 ring-inset ring-[#2896a4] shadow-[inset_0_0_0_1px_#2896a4]" : ""} ${dragging ? "opacity-40" : ""}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
        style={{ backgroundColor: technology.color }}
      />

      <div className="pointer-events-none relative z-10 flex items-center justify-between">
        <span className="text-[10px] font-black text-black/35 transition-colors duration-500 group-hover:text-white/60">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="h-2.5 w-2.5 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white"
          style={{ backgroundColor: technology.color }}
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
            className="h-10 w-10 object-contain transition-[filter,transform] duration-[850ms] ease-out group-hover:scale-105 group-hover:brightness-0 group-hover:invert sm:h-12 sm:w-12"
          />
        </div>
        <div>
          <h3 className="text-lg font-black tracking-tight transition-colors duration-500 group-hover:text-white sm:text-2xl">
            {technology.name}
          </h3>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.13em] text-black/40 transition-colors duration-500 group-hover:text-white/65">
            {technology.category}
          </p>
        </div>
      </div>
    </article>
  );
}
