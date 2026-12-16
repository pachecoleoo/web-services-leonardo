"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const setSpeed = () => { video.playbackRate = 1.5; };
    setSpeed();
    video.addEventListener("loadedmetadata", setSpeed);
    video.addEventListener("play", setSpeed);
    return () => {
      video.removeEventListener("loadedmetadata", setSpeed);
      video.removeEventListener("play", setSpeed);
    };
  }, []);

  return (
    <section
      id="inicio"
      className="relative isolate flex h-[100svh] w-full max-w-full flex-col overflow-hidden bg-[#080808] text-white"
    >
      {/* Video a pantalla completa, a su calidad original, sin filtros ni opacidad. */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/logo-negro.png"
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      >
        <source src="/video/leonardo_hero_fullHD.mp4" type="video/mp4" />
      </video>

      {/* Degradado lateral suave: solo para mantener el texto legible. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#080808]/75 via-[#080808]/20 to-transparent"
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1150px] flex-col justify-center px-5 pb-8 pt-28 md:px-10 md:pt-32 lg:px-16">
        <h1 className="premium-hero-heading max-w-[650px] text-[clamp(2.65rem,5.4vw,5.4rem)] font-black uppercase leading-[.94] tracking-[-.065em]">
          Ideas que
          <span className="block">se hacen</span>
          <span className="block">
            realidad<span className="text-[#ea743c]">.</span>
          </span>
        </h1>

        <div className="premium-hero-copy mt-6 max-w-[440px] md:mt-7">
          <p className="text-sm leading-relaxed text-white/85 sm:text-base">
            Diseño y desarrollo experiencias digitales para marcas y negocios que quieren ir más allá.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-7">
            <a
              href="#proyectos"
              className="bauhaus-detach [--detach-color:#2896a4] [--detach-ink:#ffffff] group inline-flex min-h-12 items-center gap-5 rounded-full px-6 py-3 text-sm font-semibold"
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
