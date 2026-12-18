"use client";
import BauhausButton from "./BauhausButton";
import ArrowIcon from "./ArrowIcon";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = {
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      phone: String(fields.get("phone") ?? "").trim(),
      service: String(fields.get("service") ?? "").trim(),
      message: String(fields.get("message") ?? "").trim(),
      website: String(fields.get("website") ?? ""),
    };

    setStatus("sending");
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: { message?: string } = await response.json();
      if (!response.ok) throw new Error(data.message || "No se pudo enviar la consulta.");
      setStatus("sent");
      setFeedback("Tu mensaje se envió correctamente. Te responderé lo antes posible.");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "No se pudo enviar la consulta. Probá por Instagram.");
    }
  }

  const fieldClass =
    "w-full rounded-none border-b border-white/25 bg-transparent px-0 py-3 text-base text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#65c3ce] focus-visible:outline-none";

  return (
    <section
      id="contacto"
      className="relative px-5 pb-12 pt-16 text-white md:px-10 md:pb-14 md:pt-20 lg:px-16 lg:pt-24"
    >
      <div data-section-enter className="relative mx-auto w-full max-w-[1150px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-5">
          <div className="relative inline-flex items-center">
            <div aria-hidden="true" className="absolute inset-0 translate-x-[5px] translate-y-[5px] -skew-x-12 bg-[#ea743c]/35" />
            <div className="relative inline-flex -skew-x-12 items-center gap-4 border border-white/10 bg-[#080808] px-6 py-3 text-white">
              <span className="skew-x-12 border-r border-white/30 pr-4 text-xs font-black text-[#65c3ce]">06</span>
              <span className="skew-x-12 text-xs font-black uppercase tracking-[0.18em]">Contacto</span>
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[.18em] text-white/55">Tu próximo proyecto empieza acá <ArrowIcon className="inline-block align-[-2px]" width={12} height={12} /></span>
        </div>

        <div data-premium-reveal="rise" className="pt-14 md:pt-20">
          <p className="mb-5 text-xs font-bold uppercase tracking-[.23em] text-[#65c3ce]">
            ¿Tenés un proyecto en mente?
          </p>
          <h2 className="max-w-full font-black uppercase leading-[.88] tracking-[-.075em]">
            <span className="block whitespace-nowrap text-[clamp(1.9rem,5.5vw,5.6rem)] tracking-[-0.095em] text-white">
              HAGAMOS ALGO
            </span>
            <span className="block text-[clamp(3.5rem,13vw,11rem)] leading-[.9] tracking-[-0.095em] text-[#d13439]">
              GRANDE<span className="text-[#65c3ce]">.</span>
            </span>
          </h2>
        </div>

        <div data-premium-reveal="rise" className="mt-14 grid gap-12 border-t border-white/20 pt-10 md:mt-20 lg:grid-cols-[minmax(0,.73fr)_minmax(0,1.27fr)] lg:gap-20">
          <div className="flex flex-col justify-between gap-12">
            <div>
              <p className="max-w-sm text-lg leading-relaxed text-white/75 md:text-xl">
                Contame qué estás imaginando. Desde una web hasta un sistema a medida,
                podemos convertir esa idea en algo real.
              </p>
              <div className="mt-9 space-y-5 border-t border-white/15 pt-7">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/40">También podemos hablar por</p>
                  <a
                    href="https://www.instagram.com/leonardowebservices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-3 text-lg font-semibold text-white transition-colors hover:text-[#65c3ce]"
                  >
                    Instagram <ArrowIcon width={18} height={18} />
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/40">Ubicación</p>
                  <p className="mt-2 text-sm text-white/70">Neuquén · Argentina — Atención online</p>
                </div>
              </div>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[.16em] text-white/35">
              Diseño / Desarrollo / Marketing
            </p>
          </div>

          {status === "sent" ? (
            <div role="status" aria-live="polite" className="relative flex min-h-[390px] flex-col items-start justify-center overflow-hidden border border-[#2896a4]/45 bg-[#101817] p-7 sm:p-10">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#2896a4]/20" />
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#2896a4] bg-[#2896a4]/15 text-[#78d3dc]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[.2em] text-[#78d3dc]">Envío confirmado</p>
              <h3 className="max-w-lg text-[clamp(2rem,5vw,3.5rem)] font-black uppercase leading-[.98] tracking-[-.06em] text-white">
                ¡MENSAJE <span className="text-[#2896a4]">ENVIADO!</span>
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
                Recibí tu consulta correctamente. Gracias por escribirme; te voy a responder a la dirección de correo que dejaste.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setFeedback("");
                }}
                className="mt-9 inline-flex items-center gap-3 border-b border-white/50 pb-2 text-sm font-semibold text-white transition-colors hover:border-[#78d3dc] hover:text-[#78d3dc]"
              >
                Enviar otra consulta <ArrowIcon width={17} height={17} />
              </button>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="w-full" aria-label="Formulario de contacto">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="text-xl font-bold tracking-[-.04em] md:text-2xl">Contame tu idea.</h3>
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-white/40">Todos los campos * son obligatorios</span>
            </div>

            {/* Campo anti-spam oculto */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="contact-website">Sitio web</label>
              <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-white/75">Nombre *</span>
                <input name="name" type="text" autoComplete="name" required maxLength={100} placeholder="¿Cómo te llamás?" className={fieldClass} />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-white/75">Email *</span>
                <input name="email" type="email" autoComplete="email" required maxLength={180} placeholder="tu@email.com" className={fieldClass} />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-white/75">WhatsApp o teléfono (opcional)</span>
                <input name="phone" type="tel" autoComplete="tel" maxLength={50} placeholder="+54 9..." className={fieldClass} />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-white/75">¿Qué necesitás? *</span>
                <select name="service" required defaultValue="" className={fieldClass + " [&>option]:bg-[#111111] [&>option]:text-white"}>
                  <option value="" disabled>Seleccioná una opción</option>
                  <option value="Sitio web">Sitio web</option>
                  <option value="Sistema a medida">Sistema a medida</option>
                  <option value="Desarrollo integral">Desarrollo integral</option>
                  <option value="Otra consulta">Otra consulta</option>
                </select>
              </label>
            </div>

            <label className="mt-7 block">
              <span className="text-xs font-semibold text-white/75">Tu proyecto *</span>
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={4000}
                rows={5}
                defaultValue={"Hola Leonardo, me gustaría recibir información sobre tus servicios y conversar sobre un proyecto que tengo en mente. ¿Podemos coordinar una charla? ¡Gracias!"}
                className={fieldClass + " resize-y"}
              />
              <span className="mt-2 block text-xs text-white/40">
                Te dejamos un mensaje de ejemplo. Podés editarlo como quieras.
              </span>
            </label>

            <div className="mt-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <p className="max-w-xs text-xs leading-relaxed text-white/40">
                Tus datos se utilizarán únicamente para responder a tu consulta.
              </p>
              <div className="flex w-full shrink-0 justify-end sm:w-[340px]">
                <BauhausButton
                  type="submit"
                  disabled={status === "sending"}
                  accent="#ea743c"
                  className="min-h-14 w-full px-6 py-4 text-xs font-black uppercase tracking-[.06em] disabled:cursor-wait disabled:opacity-60 sm:w-[280px] sm:text-sm"
                >
                  <span className="whitespace-nowrap">
                    {status === "sending" ? "Enviando..." : "Enviar consulta"}
                  </span>
                </BauhausButton>
              </div>
            </div>
            {status === "error" && (
              <div role="alert" className="mt-6 border-l-[3px] border-[#d13439] bg-[#d13439]/10 p-4">
                <p className="text-sm font-bold text-white">No se pudo enviar el mensaje</p>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{feedback}</p>
              </div>
            )}
          </form>
          )}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[10px] font-bold uppercase tracking-[.15em] text-white/45">
          <span>Neuquén · Argentina</span>
          <span>Diseño · Desarrollo · Marketing</span>
          <span>Leonardo Web Services</span>
        </div>
      </div>
    </section>
  );
}
