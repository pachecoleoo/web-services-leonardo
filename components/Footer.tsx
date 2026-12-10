"use client";

import Image from "next/image";

const footerLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/leonardowebservices",
    icon: <InstagramIcon />,
  },
  {
    label: "GitHub",
    href: "https://github.com/pachecoleoo",
    icon: <GitHubIcon />,
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-transparent px-3 pb-3 pt-3 text-white sm:px-6 sm:pb-5 sm:pt-5 lg:px-8">
      {/* El lienzo global sigue visible alrededor: misma envolvente que el Navbar. */}
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[24px] border border-white/10 bg-[#080808]/80 shadow-[0_18px_50px_rgba(0,0,0,.18)] backdrop-blur-xl sm:rounded-[28px]">
        {/* Resplandor contenido, sin crear un fondo nuevo para la página. */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-48 h-72 w-72 rounded-full bg-[#2896a4]/[0.09] blur-[90px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-52 left-1/4 h-72 w-72 rounded-full bg-[#d13439]/[0.06] blur-[100px]" />

        <div data-section-enter className="relative mx-auto w-full max-w-[1150px] px-5 pb-8 pt-12 md:px-10 md:pt-16 lg:px-0">
          <div className="grid gap-12 pb-12 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <a
                href="#inicio"
                aria-label="Leonardo Web Services, volver al inicio"
                className="inline-flex transition-opacity duration-300 hover:opacity-70"
              >
                <Image
                  src="/logo-blanco.png"
                  alt="Leonardo Web Services"
                  width={130}
                  height={100}
                  className="h-auto w-24 object-contain md:w-28"
                />
              </a>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/60 md:text-base">
                Diseño y desarrollo soluciones digitales que ayudan a marcas y
                negocios a crecer.
              </p>
              <div className="mt-7 flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/65 transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white hover:text-black"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <nav
              aria-label="Navegación del pie de página"
              className="grid grid-cols-2 gap-x-9 gap-y-5 sm:grid-cols-3 md:grid-cols-2"
            >
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-2 text-[11px] font-medium tracking-[-.01em] text-white/65 transition-colors duration-300 hover:text-white"
                >
                  <span className="h-px w-0 bg-[#2896a4] transition-all duration-300 group-hover:w-3" />
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="h-px bg-white/10" />

          <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] font-medium tracking-[.06em] text-white/35">
              © {new Date().getFullYear()} Leonardo Web Services
            </p>
            <a
              href="#inicio"
              className="group inline-flex w-fit items-center gap-3 text-[11px] font-medium text-white/55 transition-colors hover:text-white"
            >
              Volver arriba
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-white group-hover:text-black">
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[17px] w-[17px]"
      aria-hidden="true"
    >
      <path d="M6.5 8.3H3.2V21h3.3V8.3ZM4.85 3A1.94 1.94 0 1 0 4.85 6.88 1.94 1.94 0 0 0 4.85 3ZM21 13.72c0-3.82-2.04-5.6-4.77-5.6a4.12 4.12 0 0 0-3.74 2.06V8.3H9.2V21h3.29v-6.29c0-1.66.31-3.27 2.37-3.27 2.03 0 2.06 1.9 2.06 3.38V21H21v-7.28Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49v-1.91c-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.11 2.91.85.09-.67.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.93a9.3 9.3 0 0 1 2.5.35c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.04.36.32.68.95.68 1.92v2.8c0 .27.18.59.69.49A10.23 10.23 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}
