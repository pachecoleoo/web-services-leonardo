export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] w-full max-w-full flex-col overflow-hidden bg-[#080808] text-white"
    >
      {/* El video es el protagonista: sin transparencia artificial ni grano encima. */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/logo-negro.png"
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      >
        <source src="/video/hero2.mp4" type="video/mp4" />
      </video>

      {/* Contraste localizado a la izquierda para mantener visible el resto del video. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#080808]/85 via-[#080808]/45 to-[#080808]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[35%] bg-gradient-to-t from-[#080808]/70 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-[1150px] flex-1 flex-col justify-center px-5 pb-20 pt-36 md:px-10 md:pb-24 lg:px-16">
        <div className="animate-reveal flex items-center gap-3">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#65c3ce]" />
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-white/75 sm:text-xs">
            Diseño · Desarrollo · Estrategia
          </p>
        </div>

        <h1 className="animate-reveal-delay mt-7 max-w-[820px] text-[clamp(3.2rem,8.1vw,7.3rem)] font-black uppercase leading-[.88] tracking-[-.075em]">
          Ideas que
          <span className="block">se hacen</span>
          <span className="block">
            realidad<span className="text-[#ea743c]">.</span>
          </span>
        </h1>

        <div className="animate-reveal-delay mt-9 max-w-[510px]">
          <p className="text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
            Diseño y desarrollo experiencias digitales para marcas y negocios que quieren ir más allá.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="group inline-flex min-h-12 items-center gap-7 rounded-full bg-[#2896a4] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#227f8b]"
            >
              Ver proyectos
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
            </a>
            <a
              href="#contacto"
              className="border-b border-white/60 py-2 text-sm font-medium text-white/90 transition-colors hover:border-[#65c3ce] hover:text-[#65c3ce]"
            >
              Hablemos ↗
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1150px] items-center justify-between gap-4 border-t border-white/15 px-5 py-4 text-[10px] font-bold uppercase tracking-[.14em] text-white/60 md:px-10 lg:px-16">
        <span>Leonardo Web Services</span>
        <a href="#sobre-mi" className="group inline-flex items-center gap-3 transition-colors hover:text-white">
          <span>Descubrí más</span>
          <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-y-1">↓</span>
        </a>
      </div>
    </section>
  );
}
