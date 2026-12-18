"use client";
import BauhausButton from "./BauhausButton";
import ArrowIcon from "./ArrowIcon";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

const navLinks = [
  { label: "Proyectos", href: "#proyectos", color: "#2896a4", ink: "#ffffff" },
  { label: "Servicios", href: "#servicios", color: "#e6b72e", ink: "#080808" },
  { label: "Proceso", href: "#proceso", color: "#ea743c", ink: "#080808" },
  { label: "Sobre mí", href: "#sobre-mi", color: "#d13439", ink: "#ffffff" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (menuOpen) {
      setNavHidden(false);
      return;
    }

    let previousY = window.scrollY;
    let distance = 0;
    let lastDirection = 0;

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const difference = currentY - previousY;
      previousY = currentY;

      // Mostrar siempre el menú en la parte superior.
      if (currentY <= 80) {
        distance = 0;
        lastDirection = 0;
        setNavHidden(false);
        return;
      }

      // Umbral para evitar parpadeos al mover un poco el scroll.
      if (Math.abs(difference) < 1) return;
      const direction = Math.sign(difference);
      distance = direction === lastDirection ? distance + Math.abs(difference) : Math.abs(difference);
      lastDirection = direction;

      if (distance >= 22) {
        setNavHidden(direction > 0);
        distance = 0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 text-white transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none sm:px-6 sm:pt-5 lg:px-8 ${navHidden && !menuOpen ? "-translate-y-[125%]" : "translate-y-0"}`}>
      <div className="mx-auto max-w-[1600px] overflow-visible rounded-[24px] border border-white/10 bg-[#080808]/95 shadow-[0_18px_50px_rgba(0,0,0,.22)] backdrop-blur-xl sm:rounded-[28px]">
        <div className="flex h-[76px] items-center justify-between gap-5 px-5 sm:px-8 lg:h-[88px] lg:px-11">
          <a href="#inicio" onClick={closeMenu} aria-label="Leonardo Web Services, ir al inicio" className="flex shrink-0 items-center">
            <Image
              src="/leonardo_logo_horizontal_blanco_transparente.png"
              alt="Leonardo Web Services"
              width={1470}
              height={300}
              priority
              className="h-auto w-[115px] object-contain sm:w-[130px] lg:w-[145px]"
            />
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex xl:gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative isolate inline-flex min-h-11 items-center justify-center px-4 py-3 text-[13px] tracking-[-.02em] text-white/80 outline-offset-2 xl:px-5 xl:text-sm"
              >
                {/* Pieza negra desplazada: da profundidad sin alterar la estructura. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[5px] translate-x-[5px] translate-y-[5px] -skew-x-[12deg] bg-[#343434] opacity-0 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                {/* Cara de color Bauhaus; se despliega solo en hover/focus. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[5px] -skew-x-[12deg] scale-[.88] opacity-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none group-hover:-translate-x-[3px] group-hover:-translate-y-[3px] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                  style={{ backgroundColor: link.color }}
                />
                <span
                  className="relative z-10 font-normal transition-[color,transform] duration-300 ease-out group-hover:-translate-x-[3px] group-hover:-translate-y-[3px] group-hover:font-semibold group-focus-visible:font-semibold"
                  style={{ "--hover-ink": link.ink } as CSSProperties}
                >
                  <span className="group-hover:text-[var(--hover-ink)] group-focus-visible:text-[var(--hover-ink)]">
                    {link.label}
                  </span>
                </span>
              </a>
            ))}
          </nav>

          {/* Solo escritorio: en móvil el acceso a Contacto queda dentro del menú desplegable. */}
          <div className="hidden lg:block">
            <BauhausButton href="#contacto" accent="#2896a4" arrow="right" className="min-h-12 shrink-0 px-6 text-sm font-medium">
              Contacto
            </BauhausButton>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-controls="leonardo-mobile-nav"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-3 rounded-full border border-white/60 px-5 text-sm font-medium transition hover:bg-white hover:text-black lg:hidden"
          >
            {menuOpen ? "Cerrar" : "Menú"}
            <span aria-hidden="true" className="text-lg">{menuOpen ? "×" : "+"}</span>
          </button>
        </div>

        <div
          id="leonardo-mobile-nav"
          className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${menuOpen ? "grid-rows-[1fr] border-t border-white/15 opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <nav aria-label="Navegación móvil" className="min-h-0 overflow-hidden px-5 sm:px-8">
            <div className="pb-6 pt-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-14 items-center justify-between border-b border-white/10 py-3 text-xl font-medium tracking-tight transition-colors hover:text-[#2896a4]"
                >
                  {link.label}
                  <ArrowIcon direction="up-right" className="shrink-0 text-white/75" width={18} height={18} />
                </a>
              ))}
              <a
                href="#contacto"
                onClick={closeMenu}
                className="mt-5 flex min-h-12 items-center justify-between rounded-full border border-white/75 px-6 text-sm font-medium transition-colors hover:bg-white hover:text-black"
              >
                Contacto <ArrowIcon direction="right" width={18} height={18} />
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
