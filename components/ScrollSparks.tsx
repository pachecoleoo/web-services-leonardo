"use client";

import { useEffect, useRef } from "react";

/**
 * Destellos globales: un único plano sobre el lienzo del sitio.
 * Se mueven levemente con el scroll, sin animación continua.
 */
const sparks = [
  { x: 8, y: 17, size: 3, color: "#bce9ef", phase: 0.3, speed: 1.0, cross: true },
  { x: 23, y: 69, size: 2, color: "#ffffff", phase: 1.9, speed: 0.7, cross: false },
  { x: 40, y: 29, size: 2, color: "#ea743c", phase: 2.7, speed: 1.1, cross: false },
  { x: 62, y: 76, size: 3, color: "#91d2dc", phase: 1.2, speed: 0.9, cross: true },
  { x: 83, y: 23, size: 2, color: "#fff3df", phase: 3.1, speed: 0.8, cross: false },
  { x: 94, y: 58, size: 3, color: "#2896a4", phase: 0.8, speed: 1.2, cross: true },
  { x: 12, y: 88, size: 2, color: "#d88974", phase: 2.2, speed: 0.6, cross: false },
  { x: 74, y: 48, size: 2, color: "#e9f9fb", phase: 4.2, speed: 1.0, cross: false },
] as const;

export default function ScrollSparks() {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const amount = window.scrollY;
      // No competir con el video del Hero.
      const visibility = Math.min(1, Math.max(0, (amount - 240) / 400));
      field.style.opacity = String(visibility);

      const nodes = field.children;
      for (let i = 0; i < sparks.length; i++) {
        const node = nodes[i] as HTMLElement | undefined;
        if (!node) continue;
        if (reducedMotion.matches) {
          node.style.transform = "translate3d(0,0,0)";
          continue;
        }
        const spark = sparks[i];
        // Desplazamiento contenido (no se acumula ni se sale de pantalla).
        const dx = Math.sin(amount / (330 / spark.speed) + spark.phase) * 13;
        const dy = Math.cos(amount / (410 / spark.speed) + spark.phase) * 19;
        node.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0)`;
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={fieldRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[8] overflow-hidden opacity-0 transition-opacity duration-700"
    >
      {sparks.map((spark, i) => (
        <span
          key={i}
          className="absolute flex items-center justify-center"
          style={{
            left: `${spark.x}%`,
            top: `${spark.y}%`,
            width: 18,
            height: 18,
            opacity: spark.cross ? 0.7 : 0.48,
            willChange: "transform",
          }}
        >
          <span
            className="absolute rounded-full"
            style={{
              width: spark.size,
              height: spark.size,
              backgroundColor: spark.color,
              boxShadow: `0 0 7px 2px ${spark.color}42, 0 0 18px 4px ${spark.color}18`,
            }}
          />
          {spark.cross && (
            <>
              <span className="absolute h-px w-3 rounded-full" style={{ background: `linear-gradient(90deg,transparent,${spark.color}90,transparent)` }} />
              <span className="absolute h-3 w-px rounded-full" style={{ background: `linear-gradient(180deg,transparent,${spark.color}90,transparent)` }} />
            </>
          )}
        </span>
      ))}
    </div>
  );
}
