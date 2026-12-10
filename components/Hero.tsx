export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex h-[100svh] w-full max-w-full flex-col overflow-hidden bg-[#080808] text-white"
    >
      {/* Video a pantalla completa, a su calidad original, sin filtros ni opacidad. */}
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

      {/* Degradado lateral suave: solo para mantener el texto legible. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#080808]/65 via-[#080808]/25 to-transparent"
      />

      <div className="mx-auto flex h-full w-full max-w-[1150px] flex-col justify-center px-5 pb-8 pt-28 md:px-10 md:pt-32 lg:px-16">
        <h1 className="animate-reveal max-w-[820px] text-[clamp(3rem,8.1vw,7.3rem)] font-black uppercase leading-[.88] tracking-[-.075em]">
          Ideas que
          <span className="block">se hacen</span>
          <span className="block">
            realidad<span className="text-[#ea743c]">.</span>
          </span>
        </h1>

        <div className="animate-reveal-delay mt-7 max-w-[510px] md:mt-9">
          <p className="text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
            Diseño y desarrollo experiencias digitales para marcas y negocios que quieren ir más allá.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-7">
            <a
              href="#proyectos"
              className="bauhaus-detach [--detach-color:#2896a4] group inline-flex min-h-12 items-center gap-7 rounded-full bg-[#2896a4] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#227f8b]"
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
    </section>
  );
}
