/**
 * Ornamentación Bauhaus discreta sobre un único lienzo de altura completa.
 * No es fija ni se reinicia por sección: las formas pertenecen a toda la página.
 */
export default function BackgroundOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* La primera forma aparece después del Hero para respetar su video. */}
      <div className="absolute -right-[155px] top-[16%] h-[360px] w-[360px] rounded-full border-[42px] border-[#2896a4]/[0.075] sm:-right-[185px] sm:h-[480px] sm:w-[480px] sm:border-[55px]" />

      {/* Media luna cálida sobre el tramo de proyectos y servicios. */}
      <div className="absolute -left-[155px] top-[34%] h-[340px] w-[340px] rounded-full border-[43px] border-[#ea743c]/[0.055] sm:-left-[205px] sm:h-[440px] sm:w-[440px] sm:border-[58px]" />

      {/* Trazos mínimos geométricos, sin rellenar bloques de contenido. */}
      <div className="absolute right-[9%] top-[46%] h-[190px] w-px rotate-[16deg] bg-gradient-to-b from-transparent via-white/[0.10] to-transparent" />
      <div className="absolute right-[12%] top-[48%] h-[13px] w-[94px] -rotate-[16deg] rounded-full bg-[#d13439]/[0.09] sm:w-[145px]" />

      {/* Arco abierto: contrapeso visual en el segundo tramo del lienzo. */}
      <div className="absolute -right-[140px] top-[62%] h-[300px] w-[300px] rotate-[-28deg] rounded-full border-[36px] border-l-transparent border-b-transparent border-[#2896a4]/[0.095] sm:-right-[190px] sm:h-[440px] sm:w-[440px] sm:border-[52px]" />

      {/* Detalles de escala menor para evitar un patrón repetitivo. */}
      <div className="absolute left-[10%] top-[74%] h-5 w-5 rounded-full border-[5px] border-[#ea743c]/20" />
      <div className="absolute left-[13%] top-[75%] h-px w-28 -rotate-[15deg] bg-white/[0.075]" />

      {/* Último arco, contenido en el lienzo sin interrumpir Contacto / Footer. */}
      <div className="absolute -left-[155px] top-[87%] h-[320px] w-[320px] rounded-full border-[44px] border-[#d13439]/[0.06] sm:-left-[210px] sm:h-[450px] sm:w-[450px] sm:border-[60px]" />
    </div>
  );
}
