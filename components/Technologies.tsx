"use client";

import { useRef, useState, type PointerEvent, type KeyboardEvent } from "react";
import SectionNext from "./SectionNext";

type Piece = {
  id: string;
  title: string;
  icon?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  dark?: boolean;
};

const iconBase = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

const tickerTechnologies = [
  { name: "Next.js", icon: iconBase + "nextjs/nextjs-original.svg" },
  { name: "React", icon: iconBase + "react/react-original.svg" },
  { name: "TypeScript", icon: iconBase + "typescript/typescript-original.svg" },
  { name: "JavaScript", icon: iconBase + "javascript/javascript-original.svg" },
  { name: "Tailwind CSS", icon: iconBase + "tailwindcss/tailwindcss-original.svg" },
  { name: "Node.js", icon: iconBase + "nodejs/nodejs-original.svg" },
  { name: "MongoDB", icon: iconBase + "mongodb/mongodb-original.svg" },
  { name: "PostgreSQL", icon: iconBase + "postgresql/postgresql-original.svg" },
  { name: "Git", icon: iconBase + "git/git-original.svg" },
  { name: "Vercel", icon: iconBase + "vercel/vercel-original.svg" },
];

const initialPieces: Piece[] = [
  { id: "idea", title: "LA IDEA", x: 1, y: 0, w: 2, h: 2, color: "#e6b72e", dark: true },
  { id: "react", title: "React", icon: iconBase + "react/react-original.svg", x: 0, y: 0, w: 1, h: 2, color: "#f4ecde", dark: true },
  { id: "ts", title: "TypeScript", icon: iconBase + "typescript/typescript-original.svg", x: 3, y: 0, w: 1, h: 2, color: "#268fa1" },
  { id: "js", title: "JavaScript", icon: iconBase + "javascript/javascript-original.svg", x: 0, y: 2, w: 1, h: 2, color: "#f4ecde", dark: true },
  { id: "tailwind", title: "Tailwind", icon: iconBase + "tailwindcss/tailwindcss-original.svg", x: 3, y: 2, w: 1, h: 2, color: "#d44836" },
  { id: "node", title: "Node.js", icon: iconBase + "nodejs/nodejs-original.svg", x: 1, y: 2, w: 2, h: 1, color: "#f4ecde", dark: true },
  { id: "mongo", title: "MongoDB", icon: iconBase + "mongodb/mongodb-original.svg", x: 1, y: 3, w: 1, h: 1, color: "#ea743c" },
  { id: "postgres", title: "PostgreSQL", icon: iconBase + "postgresql/postgresql-original.svg", x: 2, y: 3, w: 1, h: 1, color: "#f4ecde", dark: true },
  { id: "git", title: "Git", icon: iconBase + "git/git-original.svg", x: 0, y: 4, w: 1, h: 1, color: "#f4ecde", dark: true },
  { id: "vercel", title: "Vercel", icon: iconBase + "vercel/vercel-original.svg", x: 3, y: 4, w: 1, h: 1, color: "#f4ecde", dark: true },
];

function canMove(pieces: Piece[], piece: Piece, dx: number, dy: number) {
  const nx = piece.x + dx;
  const ny = piece.y + dy;
  if (nx < 0 || ny < 0 || nx + piece.w > 4 || ny + piece.h > 5) return false;
  return !pieces.some((other) =>
    other.id !== piece.id &&
    nx < other.x + other.w &&
    nx + piece.w > other.x &&
    ny < other.y + other.h &&
    ny + piece.h > other.y
  );
}

function Lightbulb({ lit = false }: { lit?: boolean }) {
  return (
    <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      className={lit ? "drop-shadow-[0_0_9px_rgba(255,255,255,.9)]" : ""}>
      <path d="M9 18h6M10 22h4M9 18c0-2-4-4-4-9a7 7 0 0 1 14 0c0 5-4 7-4 9M9 14c1.7 1 4.3 1 6 0" />
    </svg>
  );
}

export default function Technologies() {
  const [pieces, setPieces] = useState<Piece[]>(() => initialPieces.map((piece) => ({ ...piece })));
  const [selected, setSelected] = useState<string | null>(null);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const pointer = useRef<{ id: string; x: number; y: number } | null>(null);
  const board = useRef<HTMLDivElement>(null);

  const selectedPiece = pieces.find((piece) => piece.id === selected);

  const move = (id: string, dx: number, dy: number, distance = 1) => {
    if (won) return;
    let next = pieces;
    let movedCount = 0;
    for (let step = 0; step < distance; step++) {
      const piece = next.find((item) => item.id === id);
      if (!piece || !canMove(next, piece, dx, dy)) break;
      next = next.map((item) => item.id === id ? { ...item, x: item.x + dx, y: item.y + dy } : item);
      movedCount++;
      const goal = next.find((item) => item.id === "idea");
      if (goal?.x === 1 && goal.y === 3) break;
    }
    if (movedCount) {
      setPieces(next);
      setMoves((count) => count + movedCount);
      if (next.find((item) => item.id === "idea")?.y === 3) setWon(true);
    }
  };

  const reset = () => {
    setPieces(initialPieces.map((piece) => ({ ...piece })));
    setSelected(null);
    setMoves(0);
    setWon(false);
  };

  const onPointerStart = (event: PointerEvent<HTMLButtonElement>, id: string) => {
    if (won) return;
    pointer.current = { id, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerFinish = (event: PointerEvent<HTMLButtonElement>, id: string) => {
    const start = pointer.current;
    if (!start || start.id !== id) return;
    pointer.current = null;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 18) {
      setSelected(id);
      return;
    }
    const horizontal = Math.abs(deltaX) > Math.abs(deltaY);
    const unit = horizontal ? (board.current?.clientWidth || 400) / 4 : (board.current?.clientHeight || 500) / 5;
    const distance = Math.max(1, Math.round(Math.abs(horizontal ? deltaX : deltaY) / unit));
    move(id, horizontal ? Math.sign(deltaX) : 0, horizontal ? 0 : Math.sign(deltaY), distance);
    setSelected(id);
  };

  const onPieceKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const directions: Record<string, [number, number]> = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    const direction = directions[event.key];
    if (direction) {
      event.preventDefault();
      setSelected(id);
      move(id, direction[0], direction[1]);
    }
  };

  const controls: { label: string; symbol: string; dx: number; dy: number }[] = [
    { label: "Mover arriba", symbol: "↑", dx: 0, dy: -1 },
    { label: "Mover izquierda", symbol: "←", dx: -1, dy: 0 },
    { label: "Mover abajo", symbol: "↓", dx: 0, dy: 1 },
    { label: "Mover derecha", symbol: "→", dx: 1, dy: 0 },
  ];

  return (
    <section id="tecnologias" className="texture-paper px-5 py-20 text-[#080808] md:px-10 md:py-24 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1150px]">
        <div className="relative inline-flex items-center">
          <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
          <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
            <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">05</span>
            <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Tecnologías</span>
          </div>
        </div>

        <div className="mt-7 grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-6 xl:gap-8">
          <div className="max-w-[690px]">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[.22em] text-[#2896a4]">
              Pensar · Mover · Resolver
            </p>
            <h2 className="text-[clamp(3.1rem,7vw,6.7rem)] font-black uppercase leading-[.86] tracking-[-.075em] lg:text-[clamp(3.8rem,6.2vw,6.7rem)]">
              DE LA IDEA<br />A LA<br /><span className="text-[#ea743c]">SOLUCIÓN.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-black/60">
              Cada proyecto es un desafío de ingenio. <strong className="text-[#080808]">Mové las piezas, liberá el camino y encontrá la solución.</strong>
            </p>

            <div className="mt-7 flex max-w-lg items-center gap-4 border-t border-black/20 pt-4">
              <div className="h-8 w-8 shrink-0 bg-[#e6b72e] text-center text-xl font-black leading-8">↘</div>
              <p className="text-xs leading-relaxed text-black/60">
                Llevá el cuadrado amarillo con la lamparita hasta la salida de abajo. Ninguna pieza puede atravesar otra.
              </p>
            </div>
            <p className="mt-6 text-[10px] font-black uppercase tracking-[.18em] text-black/40">
              Diseño / Estrategia / Desarrollo
            </p>
          </div>

          <div className="mx-auto w-full max-w-[410px] lg:mr-0 lg:ml-0">
            <div className="mb-2 flex items-center justify-between gap-4">
              <span className="text-[10px] font-black uppercase tracking-[.16em] text-black/65">
                {won ? "¡Idea desbloqueada!" : "Deslizá para resolver"}
              </span>
              <span aria-live="polite" className="text-[10px] font-black tabular-nums tracking-[.14em] text-[#2896a4]">
                {String(moves).padStart(2, "0")} MOV.
              </span>
            </div>

            <div className="border-[5px] border-[#080808] bg-[#080808] sm:border-[7px]">
              <div ref={board} className="relative aspect-[4/5] w-full touch-none overflow-hidden bg-[#080808]" aria-label="Juego de ingenio: bloques deslizantes">
                {pieces.map((piece) => {
                  const active = selected === piece.id;
                  return (
                    <button
                      key={piece.id}
                      type="button"
                      aria-label={piece.id === "idea" ? "Pieza amarilla con lamparita, objetivo del juego" : "Mover " + piece.title}
                      aria-pressed={active}
                      onPointerDown={(event) => onPointerStart(event, piece.id)}
                      onPointerUp={(event) => onPointerFinish(event, piece.id)}
                      onPointerCancel={() => { pointer.current = null; }}
                      onKeyDown={(event) => onPieceKeyDown(event, piece.id)}
                      style={{
                        left: (piece.x / 4 * 100) + "%",
                        top: (piece.y / 5 * 100) + "%",
                        width: (piece.w / 4 * 100) + "%",
                        height: (piece.h / 5 * 100) + "%",
                      }}
                      className="absolute cursor-grab p-[2.5px] text-left outline-offset-[-5px] transition-[left,top] duration-[370ms] ease-[cubic-bezier(.22,1,.36,1)] active:cursor-grabbing focus-visible:z-20"
                    >
                      <span
                        className={"relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-0.5 text-center transition-shadow " + (active ? "ring-[3px] ring-inset ring-[#080808]/55" : "")}
                        style={{ backgroundColor: piece.color, color: piece.dark ? "#080808" : "white" }}
                      >
                        {piece.id === "idea" ? (
                          <>
                            <span className="mb-1 scale-[.8] sm:scale-90"><Lightbulb lit={won} /></span>
                            <span className="text-[10px] font-black uppercase tracking-[.14em] sm:text-xs">
                              {won ? "SOLUCIÓN" : "LA IDEA"}
                            </span>
                          </>
                        ) : (
                          <>
                            {piece.icon && (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                draggable={false}
                                src={piece.icon}
                                alt=""
                                aria-hidden="true"
                                className={"mb-1.5 h-7 w-7 object-contain sm:h-8 sm:w-8 " + (!piece.dark ? "brightness-0 invert opacity-100" : "brightness-0 opacity-95")}
                              />
                            )}
                            <span className="max-w-full break-words px-1 text-[10px] font-black leading-tight tracking-[-.02em] sm:text-[11px]">{piece.title}</span>
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
                {won && (
                  <div role="status" className="pointer-events-none absolute inset-x-3 top-[44%] z-30 bg-[#080808] px-3 py-3 text-center text-sm font-black uppercase tracking-[.08em] text-[#e6b72e] shadow-xl">
                    💡 ¡Idea desbloqueada!
                  </div>
                )}
              </div>
            </div>

            <div className="mx-auto flex w-1/2 items-center justify-center border-x-[5px] border-b-[5px] border-[#080808] bg-[#e6b72e] px-2 py-1.5 sm:border-x-[7px] sm:border-b-[7px]">
              <span className="text-[10px] font-black uppercase tracking-[.17em]">↓ SALIDA</span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[10px] font-bold text-black/55">Arrastrá o seleccioná una pieza.</p>
              <div className="flex items-center gap-1">
                {controls.map((control) => (
                  <button
                    key={control.symbol}
                    type="button"
                    aria-label={control.label}
                    disabled={!selectedPiece || won || !canMove(pieces, selectedPiece, control.dx, control.dy)}
                    onClick={() => { if (selectedPiece) move(selectedPiece.id, control.dx, control.dy); }}
                    className="flex h-8 w-8 items-center justify-center border border-[#080808]/30 bg-[#f0e7d6] text-sm font-black transition-colors hover:bg-[#080808] hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
                  >
                    {control.symbol}
                  </button>
                ))}
                <button type="button" onClick={reset} className="ml-2 border-b border-black/35 py-1 text-[10px] font-black uppercase tracking-[.1em] hover:border-[#d44836] hover:text-[#d44836]">
                  Reiniciar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Franja continua de tecnologías: dos copias para desplazamiento sin cortes. */}
        <div className="mt-12 border-y border-black/15 py-3 sm:mt-16 sm:py-4">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-5 bg-[#2896a4]" />
            <p className="text-[10px] font-black uppercase tracking-[.2em] text-black/45">Stack tecnológico</p>
          </div>
          <div className="relative overflow-hidden" aria-label="Tecnologías utilizadas">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-9 bg-gradient-to-r from-[#ebe8e1] to-transparent sm:w-16" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-9 bg-gradient-to-l from-[#ebe8e1] to-transparent sm:w-16" />
            <div className="tech-ticker-track flex w-max items-center">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12" aria-hidden={copy === 1}>
                  {tickerTechnologies.map((technology) => (
                    <div key={technology.name} className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={technology.icon} alt="" draggable={false} loading="lazy" className="h-6 w-6 object-contain opacity-80 grayscale sm:h-7 sm:w-7" />
                      <span className="text-xs font-bold tracking-[-.02em] text-black/55 sm:text-sm">{technology.name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes tech-ticker-right {
            from { transform: translateX(-50%); }
            to { transform: translateX(0); }
          }
          .tech-ticker-track {
            animation: tech-ticker-right 38s linear infinite;
            will-change: transform;
          }
          @media (prefers-reduced-motion: reduce) {
            .tech-ticker-track { animation: none; transform: none; }
          }
        `}</style>
      </div>
      <SectionNext href="#contacto" title="Contacto" number="06" />
    </section>
  );
}
