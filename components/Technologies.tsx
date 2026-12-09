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

        {/* El contenido principal se integra en el mosaico: herramientas al costado y debajo. */}
        <div className="mt-14 grid gap-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col justify-center pb-14 lg:border-t lg:border-black/15 lg:py-12 lg:pr-12">
            <h2 className="max-w-3xl break-words text-[clamp(3.1rem,8vw,6rem)] font-black uppercase leading-[0.87] tracking-[-0.075em] lg:text-[clamp(3.2rem,5.6vw,5.7rem)]">
              Herramientas para crear soluciones que{" "}
              <span className="text-[#ea743c]">funcionan.</span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-black/55 md:text-lg">
              Selecciono las tecnologías adecuadas de acuerdo con las
              necesidades, características y objetivos de cada proyecto.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <div className="h-[2px] w-12 bg-[#2896a4]" />
              <p className="text-xs font-black uppercase tracking-[0.16em]">
                Tecnología con propósito
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 border-l border-t border-black/15">
            {[technologies[6], technologies[8], technologies[9], technologies[7]].map((technology) => (
              <TechnologyCard key={technology.name} technology={technology} index={technologies.indexOf(technology)} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 border-l border-t border-black/15 sm:grid-cols-3 lg:mt-0">
          {technologies.slice(0, 6).map((technology, index) => (
            <TechnologyCard key={technology.name} technology={technology} index={index} />
          ))}
        </div>
      </div>
      <SectionNext href="#contacto" title="Contacto" number="06" />
    </section>
  );
}

type Technology = (typeof technologies)[number];

function TechnologyCard({ technology, index }: { technology: Technology; index: number }) {
  return (
    <article className="group relative flex min-h-44 flex-col justify-between overflow-hidden border-b border-r border-black/15 p-5 sm:min-h-48 sm:p-7">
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

      <div className="relative z-10 mt-8">
        <div className="mb-4 flex h-11 w-11 items-center justify-center sm:h-14 sm:w-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={technology.icon}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-10 w-10 object-contain transition-[filter,transform] duration-[850ms] ease-out group-hover:scale-105 group-hover:brightness-0 group-hover:invert sm:h-12 sm:w-12"
          />
        </div>
        <h3 className="text-lg font-black tracking-tight transition-colors duration-500 group-hover:text-white sm:text-2xl">
          {technology.name}
        </h3>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.13em] text-black/40 transition-colors duration-500 group-hover:text-white/65">
          {technology.category}
        </p>
      </div>
    </article>
  );
}
