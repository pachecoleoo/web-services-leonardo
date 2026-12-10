/**
 * Formas Bauhaus repartidas sobre UN lienzo continuo.
 * Conserva los círculos existentes y agrega geometrías muy tenues,
 * principalmente hacia los laterales para no competir con el contenido.
 */
export default function BackgroundOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Arco original — primeras secciones, al costado del contenido. */}
      <div className="absolute -right-[155px] top-[16%] h-[360px] w-[360px] rounded-full border-[42px] border-[#2896a4]/[0.075] sm:-right-[185px] sm:h-[480px] sm:w-[480px] sm:border-[55px]" />

      {/* Pequeño conjunto ortogonal inspirado en afiches Bauhaus. */}
      <div className="absolute left-[2%] top-[23%] hidden h-[126px] w-[112px] opacity-60 lg:block">
        <span className="absolute left-0 top-0 h-[82px] w-[20px] bg-[#2896a4]/[0.12]" />
        <span className="absolute left-[20px] top-0 h-[20px] w-[82px] bg-[#ea743c]/[0.10]" />
        <span className="absolute left-[36px] top-[37px] h-[60px] w-[60px] border border-white/[0.11]" />
        <span className="absolute left-[56px] top-[56px] h-[16px] w-[16px] bg-[#d13439]/[0.19]" />
      </div>

      {/* Media luna cálida original. */}
      <div className="absolute -left-[155px] top-[34%] h-[340px] w-[340px] rounded-full border-[43px] border-[#ea743c]/[0.055] sm:-left-[205px] sm:h-[440px] sm:w-[440px] sm:border-[58px]" />

      {/* Cuarto de círculo + barra vertical: contrapeso discreto. */}
      <div className="absolute right-[2%] top-[39%] hidden h-[150px] w-[150px] opacity-65 md:block">
        <span className="absolute right-0 top-0 h-[115px] w-[115px] rounded-tl-full bg-[#2896a4]/[0.075]" />
        <span className="absolute right-[126px] top-[20px] h-[126px] w-[12px] bg-[#ea743c]/[0.12]" />
        <span className="absolute right-[14px] top-[132px] h-px w-[112px] bg-white/[0.10]" />
      </div>

      {/* Trazos y barra corta originales. */}
      <div className="absolute right-[9%] top-[46%] h-[190px] w-px rotate-[16deg] bg-gradient-to-b from-transparent via-white/[0.10] to-transparent" />
      <div className="absolute right-[12%] top-[48%] h-[13px] w-[94px] -rotate-[16deg] rounded-full bg-[#d13439]/[0.09] sm:w-[145px]" />

      {/* Geometría modular: dos rectángulos y una diagonal, bien livianos. */}
      <div className="absolute left-[3%] top-[55%] hidden h-[140px] w-[160px] opacity-70 lg:block">
        <span className="absolute left-0 top-0 h-[76px] w-[76px] border border-white/[0.12]" />
        <span className="absolute left-[76px] top-0 h-[76px] w-[30px] bg-[#ea743c]/[0.11]" />
        <span className="absolute left-[17px] top-[81px] h-px w-[130px] -rotate-[23deg] origin-left bg-[#2896a4]/[0.26]" />
      </div>

      {/* Arco abierto original. */}
      <div className="absolute -right-[140px] top-[62%] h-[300px] w-[300px] rotate-[-28deg] rounded-full border-[36px] border-l-transparent border-b-transparent border-[#2896a4]/[0.095] sm:-right-[190px] sm:h-[440px] sm:w-[440px] sm:border-[52px]" />

      {/* Semicírculo dividido + cuadrados: una alusión geométrica más, lateral. */}
      <div className="absolute right-[2%] top-[71%] hidden h-[130px] w-[125px] opacity-60 lg:block">
        <span className="absolute right-0 top-0 h-[86px] w-[86px] rounded-t-full border-[20px] border-b-0 border-[#d13439]/[0.14]" />
        <span className="absolute right-[94px] top-[60px] h-[24px] w-[24px] bg-[#2896a4]/[0.16]" />
        <span className="absolute right-[58px] top-[103px] h-px w-[65px] bg-white/[0.11]" />
      </div>

      {/* Detalles originales de escala menor. */}
      <div className="absolute left-[10%] top-[74%] h-5 w-5 rounded-full border-[5px] border-[#ea743c]/20" />
      <div className="absolute left-[13%] top-[75%] h-px w-28 -rotate-[15deg] bg-white/[0.075]" />

      {/* Una retícula mínima, apenas visible, cerca del final. */}
      <div className="absolute right-[7%] top-[82%] hidden grid-cols-3 gap-[5px] opacity-45 sm:grid">
        {Array.from({ length: 9 }, (_, index) => (
          <span
            key={index}
            className={`h-3 w-3 border border-white/[0.15] ${index === 4 ? "bg-[#ea743c]/[0.22]" : index === 6 ? "bg-[#2896a4]/[0.18]" : ""}`}
          />
        ))}
      </div>

      {/* Último arco original: el fondo no se reinicia en el Footer. */}
      <div className="absolute -left-[155px] top-[87%] h-[320px] w-[320px] rounded-full border-[44px] border-[#d13439]/[0.06] sm:-left-[210px] sm:h-[450px] sm:w-[450px] sm:border-[60px]" />
    </div>
  );
}
