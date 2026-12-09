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

const initialPieces: Piece[] = [
  { id: "idea", title: "LA IDEA", x: 1, y: 0, w: 2, h: 2, color: "#e3b52d", dark: true },
  { id: "react", title: "React", icon: iconBase + "react/react-original.svg", x: 0, y: 0, w: 1, h: 2, color: "#ebe8e1", dark: true },
  { id: "ts", title: "TypeScript", icon: iconBase + "typescript/typescript-original.svg", x: 3, y: 0, w: 1, h: 2, color: "#2896a4" },
  { id: "js", title: "JavaScript", icon: iconBase + "javascript/javascript-original.svg", x: 0, y: 2, w: 1, h: 2, color: "#ebe8e1", dark: true },
  { id: "tailwind", title: "Tailwind", icon: iconBase + "tailwindcss/tailwindcss-original.svg", x: 3, y: 2, w: 1, h: 2, color: "#d13439" },
  { id: "node", title: "Node.js", icon: iconBase + "nodejs/nodejs-original.svg", x: 1, y: 2, w: 2, h: 1, color: "#ebe8e1", dark: true },
  { id: "mongo", title: "MongoDB", icon: iconBase + "mongodb/mongodb-original.svg", x: 1, y: 3, w: 1, h: 1, color: "#ea743c" },
  { id: "postgres", title: "PostgreSQL", icon: iconBase + "postgresql/postgresql-original.svg", x: 2, y: 3, w: 1, h: 1, color: "#ebe8e1", dark: true },
  { id: "git", title: "Git", icon: iconBase + "git/git-original.svg", x: 0, y: 4, w: 1, h: 1, color: "#ebe8e1", dark: true },
  { id: "vercel", title: "Vercel", icon: iconBase + "vercel/vercel-original.svg", x: 3, y: 4, w: 1, h: 1, color: "#ebe8e1", dark: true },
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
  const solution = pieces.find((piece) => piece.id === "idea");
  const solved = solution?.x === 1 && solution?.y === 3;

  const move = (id: string, dx: number, dy: number, distance = 1) => {
    if (won) return;
    let movedCount = 0;
    let reachedExit = false;
    setPieces((previous) => {
      let next = previous;
      for (let step = 0; step < distance; step++) {
        const piece = next.find((item) => item.id === id);
        if (!piece || !canMove(next, piece, dx, dy)) break;
        next = next.map((item) => item.id === id ? { ...item, x: item.x + dx, y: item.y + dy } : item);
        movedCount += 1;
        const goal = next.find((item) => item.id === "idea");
        if (goal?.x === 1 && goal.y === 3) {
          reachedExit = true;
          break;
        }
      }
      return next;
    });
    if (movedCount) setMoves((count) => count + movedCount);
    if (reachedExit) setWon(true);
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
    <section id="tecnologias" className="texture-paper px-6 py-24 text-[#080808] md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="relative inline-flex items-center">
          <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
          <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
            <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">05</span>
            <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Tecnologías</span>
          </div>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <p className="mb-5 text-xs font-black uppercase tracking-[.18em] text-[#2896a4]">Un desafío de ingenio</p>
            <h2 className="max-w-2xl text-[clamp(3.2rem,7vw,6.5rem)] font-black uppercase leading-[.86] tracking-[-.08em]">
              DE LA IDEA A LA <span className="text-[#ea743c]">SOLUCIÓN.</span>
            </h2>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-black/60 md:text-lg">
              Cada proyecto es un rompecabezas: hay que entender las piezas, tomar decisiones y abrir un camino.
              <strong className="font-black text-black"> ¿Podés liberar la idea?</strong>
            </p>
            <div className="mt-8 border-l-[4px] border-[#2896a4] pl-5">
              <p className="text-sm font-bold">El objetivo</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-black/60">
                Deslizá los bloques de tecnologías por los espacios disponibles. Llevá la pieza amarilla de la lamparita hasta la salida inferior. Las piezas no se pueden superponer.
              </p>
            </div>
            <p className="mt-8 text-[11px] font-black uppercase tracking-[.15em] text-black/45">Diseño · Estrategia · Desarrollo</p>
          </div>

          <div className="mx-auto w-full max-w-[670px]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-black uppercase tracking-[.16em] text-black/55">
                {won ? "¡Problema resuelto!" : "Deslizá para abrir el camino"}
              </span>
              <span aria-live="polite" className="text-xs font-black uppercase tabular-nums tracking-[.16em] text-[#2896a4]">
                {moves} movimientos
              </span>
            </div>
            <div className="border-[7px] border-[#080808] bg-[#080808] p-[4px] shadow-[12px_12px_0_rgba(234,116,60,.15)] sm:border-[10px]">
              <div ref={board} className="relative aspect-[4/5] w-full touch-none overflow-hidden bg-[#080808]" aria-label="Rompecabezas de bloques deslizantes">
                {pieces.map((piece) => {
                  const active = selected === piece.id;
                  return (
                    <button
                      key={piece.id}
                      type="button"
                      aria-label={piece.id === "idea" ? "Pieza de la idea, objetivo del juego" : "Mover " + piece.title}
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
                      className="absolute cursor-grab p-[3px] text-left outline-offset-[-5px] transition-[left,top] duration-[370ms] ease-[cubic-bezier(.22,1,.36,1)] active:cursor-grabbing focus-visible:z-20"
                    >
                      <span
                        className={"relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-1.5 text-center transition-shadow sm:p-2 " + (active ? "ring-[3px] ring-inset ring-[#e3b52d]" : "")}
                        style={{ backgroundColor: piece.color, color: piece.dark ? "#080808" : "white" }}
                      >
                        {piece.id === "idea" ? (
                          <>
                            <span className="mb-2 sm:mb-3"><Lightbulb lit={won} /></span>
                            <span className="text-[11px] font-black uppercase tracking-[.1em] sm:text-base">{won ? "SOLUCIÓN" : "LA IDEA"}</span>
                          </>
                        ) : (
                          <>
                            {piece.icon && (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img draggable={false} src={piece.icon} alt="" aria-hidden="true" className="mb-2 h-6 w-6 object-contain sm:h-9 sm:w-9" />
                            )}
                            <span className="max-w-full break-words text-[clamp(.5rem,1.5vw,.85rem)] font-black leading-tight tracking-[-.03em]">{piece.title}</span>
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
                {won && (
                  <div role="status" className="pointer-events-none absolute inset-x-4 top-[42%] z-30 bg-[#080808] px-4 py-4 text-center text-lg font-black uppercase tracking-[.08em] text-[#e3b52d] shadow-xl">
                    💡 ¡La idea encontró su camino!
                  </div>
                )}
              </div>
            </div>

            <div className="mx-auto flex w-1/2 items-center justify-center gap-2 border-x-[7px] border-b-[7px] border-[#080808] bg-[#e3b52d] px-2 py-3 sm:border-x-[10px] sm:border-b-[10px]">
              <span className="text-sm font-black uppercase tracking-[.14em] text-[#080808]">↓ SALIDA</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[.13em]">Mover {selectedPiece?.title ?? "una pieza"}</p>
                <p className="mt-1 text-xs text-black/45">Arrastrá una pieza o seleccionála y usá las flechas.</p>
              </div>
              <div className="flex gap-1.5">
                {controls.map((control) => (
                  <button
                    key={control.symbol}
                    type="button"
                    aria-label={control.label}
                    disabled={!selectedPiece || won || !canMove(pieces, selectedPiece, control.dx, control.dy)}
                    onClick={() => { if (selectedPiece) move(selectedPiece.id, control.dx, control.dy); }}
                    className="flex h-10 w-10 items-center justify-center border border-black/20 bg-white/65 text-lg font-bold transition-colors hover:bg-[#080808] hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
                  >
                    {control.symbol}
                  </button>
                ))}
              </div>
              <button type="button" onClick={reset} className="border border-black/25 px-4 py-3 text-xs font-black uppercase tracking-[.1em] transition-colors hover:bg-[#080808] hover:text-white">
                ↺ Reiniciar
              </button>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-black/50">
              También uso Next.js para integrar estas tecnologías en experiencias web completas. Este desafío se inspira en los clásicos rompecabezas de bloques deslizantes.
            </p>
          </div>
        </div>
      </div>
      <SectionNext href="#contacto" title="Contacto" number="06" />
    </section>
  );
}
