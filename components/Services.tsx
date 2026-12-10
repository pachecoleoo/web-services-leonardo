const services = [
  {
    number: "01",
    image: "/Fotos/foto1.JPG",
    title: "Sitios web",
    description:
      "Landing pages y sitios corporativos modernos, rápidos y adaptados a todos los dispositivos.",
    color: "#2896a4",
  },
  {
    number: "02",
    image: "/Fotos/foto2.JPG",
    title: "Sistemas a medida",
    description:
      "Soluciones personalizadas para optimizar procesos, organizar información y mejorar la gestión.",
    color: "#d13439",
  },
  {
    number: "03",
    image: "/Fotos/foto3.JPG",
    title: "Desarrollo integral",
    description:
      "Acompañamiento desde la idea inicial hasta el diseño, desarrollo, publicación y mantenimiento.",
    color: "#ea743c",
  },
];

import SectionNext from "./SectionNext";

export default function Services() {
  return (
    <section
      id="servicios"
      className="texture-paper px-6 py-24 text-[#080808] md:px-10 md:py-32 lg:px-16 lg:py-40"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="relative inline-flex items-center">
          <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
          <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
            <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">03</span>
            <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Servicios</span>
          </div>
        </div>

        <div className="mt-14 grid items-end gap-10 lg:grid-cols-[1fr_0.55fr]">
          <h2 className="text-[18vw] font-black uppercase leading-[0.82] tracking-[-0.08em] sm:text-[14vw] lg:text-[135px]">
            ¿Qué
            <span className="block">
              hago<span className="text-[#ea743c]">?</span>
            </span>
          </h2>

          <p className="max-w-xl text-lg leading-relaxed text-black/60 md:text-xl">
            Desarrollo soluciones digitales a medida, desde una landing page
            hasta un sistema completo.
          </p>
        </div>

        <div className="mt-20 grid gap-5 lg:mt-28 lg:gap-6">
          {services.map((service) => (
            <div key={service.number} className="group relative pb-[7px] pr-[7px]">
              {/* Sombra desplazada: mismo recorte que la franja y color de cada servicio. */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 bottom-[7px] translate-x-[7px] translate-y-[7px] opacity-45 transition-transform duration-500 group-hover:translate-x-[9px] group-hover:translate-y-[9px]"
                style={{
                  backgroundColor: service.color,
                  clipPath: "polygon(2.5% 0, 100% 0, 97.5% 100%, 0 100%)",
                }}
              />

              <article
                className="relative isolate grid min-h-[175px] items-center gap-4 overflow-hidden bg-[#080808] px-8 py-7 text-white transition-transform duration-500 group-hover:-translate-y-1 sm:px-12 lg:min-h-[195px] lg:grid-cols-[64px_1fr_0.85fr_32px] lg:gap-8 lg:px-16"
                style={{ clipPath: "polygon(2.5% 0, 100% 0, 97.5% 100%, 0 100%)" }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-85 transition-transform duration-700 group-hover:scale-[1.04]"
                  style={{ backgroundImage: `url("${service.image}")` }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080808]/90 via-[#080808]/70 to-[#080808]/75"
                />

                <span className="relative z-10 text-xs font-black" style={{ color: service.color }}>
                  {service.number}
                </span>

                <h3 className="relative z-10 text-3xl font-black tracking-[-0.045em] md:text-4xl lg:text-5xl">
                  {service.title}
                </h3>

                <p className="relative z-10 max-w-lg text-sm leading-relaxed text-white/85 md:text-base">
                  {service.description}
                </p>

                <span
                  aria-hidden="true"
                  className="relative z-10 hidden text-3xl transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 lg:block"
                >
                  ↘
                </span>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-end">
          <a
            href="#contacto"
            className="group flex items-center gap-10 rounded-full bg-[#080808] px-7 py-4 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-[#2896a4]"
          >
            Consultar por un proyecto
            <span
              className="text-xl transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </div>
      </div>
      <SectionNext href="#proceso" title="Proceso" number="04" />
    </section>
  );
}
