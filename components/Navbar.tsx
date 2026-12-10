"use client";

import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sobre mí", href: "#sobre-mi" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 text-white sm:px-6 sm:pt-5 lg:px-8">
      <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[24px] border border-white/10 bg-[#080808]/95 shadow-[0_18px_50px_rgba(0,0,0,.22)] backdrop-blur-xl sm:rounded-[28px]">
        <div className="flex h-[76px] items-center justify-between gap-5 px-5 sm:px-8 lg:h-[88px] lg:px-11">
          <a href="#inicio" onClick={closeMenu} aria-label="Leonardo Web Services, ir al inicio" className="flex shrink-0 items-center">
            <Image
              src="/logo-blanco.png"
              alt="Leonardo Web Services"
              width={134}
              height={72}
              priority
              className="h-12 w-auto object-contain lg:h-14"
            />
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-7 xl:gap-11 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-normal tracking-[-.02em] text-white/80 transition-colors duration-200 hover:text-white xl:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contacto"
            className="group hidden min-h-12 shrink-0 items-center gap-5 rounded-full border border-white/75 px-6 text-sm font-medium transition-all duration-200 hover:border-[#2896a4] hover:bg-[#2896a4] lg:inline-flex"
          >
            <span aria-hidden="true" className="text-lg text-white/65 transition-transform group-hover:translate-x-1 group-hover:text-white">→</span>
            Contacto
          </a>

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
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              <a
                href="#contacto"
                onClick={closeMenu}
                className="mt-5 flex min-h-12 items-center justify-between rounded-full border border-white/75 px-6 text-sm font-medium transition-colors hover:bg-white hover:text-black"
              >
                Contacto <span aria-hidden="true">→</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
