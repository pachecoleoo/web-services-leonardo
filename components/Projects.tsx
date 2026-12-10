
const projects = [
  {
    number: "01", title: "360 Construcciones", category: "Desarrollo web · Real estate",
    description: "Una experiencia corporativa bilingüe para mostrar arquitectura, desarrollos y visión de marca.",
    image: "/Portadas/360.png", gradient: "from-[#062a47] via-[#104463] to-[#2896a4]", tag: "Sitio corporativo", url: "https://360-construcciones.vercel.app/",
  },
  {
    number: "02", title: "Anfitrión Café", category: "Landing page · Experiencia de marca",
    description: "Una presencia digital que traduce el universo de una marca en una experiencia atractiva y cercana.",
    image: "/Portadas/anfitrion.png", gradient: "from-[#302018] via-[#6c4630] to-[#c38b5f]", tag: "Brand experience", url: "https://anfitrion-nu.vercel.app/",
  },
  {
    number: "03", title: "ACSA", category: "Web corporativa · Talento",
    description: "Comunicación de servicios y una experiencia de postulaciones pensada para conectar personas y oportunidades.",
    image: "/Portadas/acsa.png", gradient: "from-[#401518] via-[#842c33] to-[#d13439]", tag: "Solución digital", url: "https://www.acsasa.com/",
  },
];

import SectionNext from "./SectionNext";

export default function Projects() {
  return (
    <section id="proyectos" className="px-5 py-16 text-white md:px-10 md:py-20 lg:px-16 lg:py-24">
      <div data-section-enter className="mx-auto w-full max-w-[1150px]">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-white/20 pb-5">
          <div className="relative inline-flex items-center">
            <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
            <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
              <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">02</span>
              <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Trabajo seleccionado</span>
            </div>
          </div>
          <span className="text-[10px] uppercase tracking-[.18em] text-white/40">Proyectos con identidad</span>
        </div>
        <div className="grid gap-8 py-14 lg:grid-cols-[1.5fr_.5fr] lg:items-end">
          <h2 className="max-w-5xl text-[clamp(3.2rem,9vw,8.6rem)] font-black uppercase leading-[.87] tracking-[-.075em]">Ideas que <span className="text-[#2896a4]">dejan</span><br />huella<span className="text-[#ea743c]">.</span></h2>
          <p className="max-w-xs text-base leading-relaxed text-white/55 lg:pb-3">Cada proyecto es una oportunidad para hacer algo distinto, útil y memorable.</p>
        </div>
        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.number} className={"group relative overflow-hidden border border-white/20 bg-[#101010] transition-[border-color,box-shadow] duration-500 hover:border-white/45 hover:shadow-[0_24px_70px_rgba(0,0,0,.22)] focus-within:border-white/45 " + (index === 0 ? "lg:col-span-2" : "")}>
              <div className={"relative isolate overflow-hidden bg-gradient-to-br " + project.gradient + (index === 0 ? " aspect-[16/10] sm:aspect-[2.35/1]" : " aspect-[16/11]")}>
                <div
                  className="absolute inset-0 bg-cover bg-top bg-no-repeat transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none group-hover:scale-[1.065]"
                  style={{ backgroundImage: `url("${project.image}")` }}
                  role="img"
                  aria-label={`Vista previa de la página web de ${project.title}`}
                />
                {/* Una veladura negra uniforme integra visualmente las tres portadas. */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/30 transition-colors duration-700 group-hover:bg-black/15" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/65" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] p-6 transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:-translate-y-1 sm:p-10">
                  <span className="mb-4 inline-block rounded-full border border-white/30 bg-black/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-white backdrop-blur-md">
                    {project.tag}
                  </span>
                  <h3 className="max-w-[90%] text-[clamp(2.1rem,5vw,5.5rem)] font-black uppercase leading-[.9] tracking-[-.065em] text-white drop-shadow-lg">
                    {project.title}
                  </h3>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir sitio web de ${project.title}`}
                  className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-[#080808]/75 text-xl text-white backdrop-blur-sm transition-[background-color,color,transform,border-color] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-white group-hover:bg-white group-hover:text-[#080808] hover:bg-white hover:text-[#080808] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-8 sm:top-8"
                >
                  ↗
                </a>
                <span aria-hidden="true" className="pointer-events-none absolute inset-4 border border-white/0 transition-[inset,border-color] duration-700 ease-out group-hover:inset-5 group-hover:border-white/30 sm:inset-6 sm:group-hover:inset-7" />
              </div>
              <div className="grid gap-5 border-t border-white/20 p-6 transition-colors duration-500 group-hover:bg-[#161616] sm:p-9 lg:grid-cols-[1fr_.85fr] lg:gap-8">
                <div>
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#2896a4]">{project.category}</p>
                  <h3 className="text-3xl font-black tracking-[-.05em] transition-colors duration-500 group-hover:text-white sm:text-4xl">{project.title}</h3>
                </div>
                <div className="flex flex-col items-start gap-5">
                  <p className="text-sm leading-relaxed text-white/55 sm:text-base">{project.description}</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border-b border-[#2896a4]/70 pb-2 text-xs font-black uppercase tracking-[.14em] text-white transition-colors hover:border-white hover:text-[#69c4ce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2896a4]">
                    Ver sitio <span aria-hidden="true" className="text-base">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <SectionNext href="#servicios" title="Servicios" number="03" light />
    </section>
  );
}
