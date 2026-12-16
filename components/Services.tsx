
import SectionNext from "./SectionNext";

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

export default function Services() {
  return (
    <section
      id="servicios"
      className="px-5 py-16 text-white md:px-10 md:py-20 lg:px-16 lg:py-24"
    >
      <div data-section-enter className="mx-auto w-full max-w-[1150px]">
        <div className="relative inline-flex items-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35"
          />
          <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-black/10 bg-[#080808] px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1">
            <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">
              03
            </span>
            <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">
              Servicios
            </span>
          </div>
        </div>

        <div data-premium-reveal="rise" className="mt-14 grid items-end gap-10 lg:grid-cols-[1fr_0.55fr]">
          <h2 className="text-[18vw] font-black uppercase leading-[0.82] tracking-[-0.08em] sm:text-[14vw] lg:text-[135px]">
            ¿Qué
            <span className="block">
              hago<span className="text-[#ea743c]">?</span>
            </span>
          </h2>

          <p className="max-w-xl text-lg leading-relaxed text-white/65 md:text-xl">
            Desarrollo soluciones digitales a medida, desde una landing page
            hasta un sistema completo.
          </p>
        </div>

        <div className="mt-20 border-t border-white/15 lg:mt-28">
          {services.map((service) => (
            <article
              key={service.number}
              data-premium-reveal="card"
              className="group relative isolate grid min-h-[180px] items-center gap-5 overflow-hidden border-b border-white/15 px-6 py-9 text-white sm:px-8 lg:min-h-[195px] lg:grid-cols-[90px_1fr_0.8fr_50px] lg:gap-10 lg:px-10"
            >
              {/* Fotografía de fondo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-30 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-[1.025]"
                style={{
                  backgroundImage: `url("${service.image}")`,
                }}
              />

      
{/* Capa oscura para mantener la legibilidad */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 -z-20 bg-[#080808]/65"
/>

{/* Color que avanza de izquierda a derecha y termina difuminado */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
  style={{
    backgroundImage: `linear-gradient(
      90deg,
      ${service.color}d9 0%,
      ${service.color}bd 45%,
      ${service.color}80 68%,
      ${service.color}30 86%,
      ${service.color}00 100%
    )`,
  }}
/>


              <span className="relative z-10 text-xs font-black text-white/85 transition-colors duration-300 group-hover:text-white">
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
                className="relative z-10 hidden text-3xl transition-transform duration-300 group-hover:rotate-45 lg:block"
              >
                ↘
              </span>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-end">
          <a
            href="#contacto"
            className="bauhaus-detach [--detach-color:#2896a4] [--detach-ink:#ffffff] group inline-flex items-center gap-8 rounded-full px-7 py-4 text-sm font-bold"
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
