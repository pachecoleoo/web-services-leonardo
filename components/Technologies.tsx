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

export default function Technologies() {
  return (
    <section id="tecnologias" className="bg-[#f3f2ee] px-6 py-24 text-[#080808] md:px-10 md:py-32 lg:px-16 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="inline-flex -rotate-2 items-center gap-4 rounded-md border border-[#080808]/15 bg-[#080808] px-5 py-3 text-[#f3f2ee] shadow-[5px_5px_0_rgba(40,150,164,0.22)] transition-transform duration-300 hover:rotate-0 md:px-6">
          <span className="border-r border-white/30 pr-4 text-xs font-black text-[#67c4cd]">05</span>
          <span className="text-xs font-black uppercase tracking-[0.18em]">Tecnologías</span>
        </div>

        {/* Mosaico Tetris: el título es una pieza doble y las otras encajan alrededor. */}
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

          {/* Primera y segunda fila, al costado del título. */}
          <TechnologyCard technology={technologies[1]} index={1} />
          <TechnologyCard technology={technologies[2]} index={2} />
          <TechnologyCard technology={technologies[0]} index={0} />
          <TechnologyCard technology={technologies[6]} index={6} />

          {/* Filas inferiores: piezas horizontales mezcladas con piezas cuadradas. */}
          <TechnologyCard technology={technologies[3]} index={3} wide />
          <TechnologyCard technology={technologies[8]} index={8} />
          <TechnologyCard technology={technologies[9]} index={9} />
          <TechnologyCard technology={technologies[4]} index={4} />
          <TechnologyCard technology={technologies[7]} index={7} />
          <TechnologyCard technology={technologies[5]} index={5} wide />
        </div>
      </div>
      <SectionNext href="#contacto" title="Contacto" number="06" />
    </section>
  );
}

type Technology = (typeof technologies)[number];

function TechnologyCard({
  technology,
  index,
  wide = false,
}: {
  technology: Technology;
  index: number;
  wide?: boolean;
}) {
  return (
    <article
      className={`group relative flex min-h-[168px] flex-col justify-between overflow-hidden bg-[#f3f2ee] p-5 sm:min-h-[195px] sm:p-7 lg:min-h-0 ${wide ? "col-span-2" : ""}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
        style={{ backgroundColor: technology.color }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[10px] font-black text-black/35 transition-colors duration-500 group-hover:text-white/60">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="h-2.5 w-2.5 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white"
          style={{ backgroundColor: technology.color }}
        />
      </div>

      <div className={`relative z-10 mt-6 ${wide ? "sm:flex sm:items-end sm:justify-between sm:gap-5" : ""}`}>
        <div className="mb-3 flex h-11 w-11 items-center justify-center sm:mb-4 sm:h-14 sm:w-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={technology.icon}
            alt=""
            aria-hidden="true"
            loading="lazy"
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
