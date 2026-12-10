/**
 * Lienzo Bauhaus orgánico: piezas sueltas, tamaños desiguales y espacios amplios.
 * Sin cuadrículas de afiche ni grandes aros de fondo.
 * Todas las formas comparten el fondo continuo de la página.
 */

function QuarterCircle({ color = "#2896a4", ring = false }: { color?: string; ring?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className="h-full w-full" aria-hidden="true">
      <path d="M0 100A100 100 0 0 1 100 0V100Z" fill={color} />
      {ring && <path d="M39 100A61 61 0 0 1 100 39V100Z" fill="#090909" />}
    </svg>
  );
}

function HalfCircle({ color = "#ea743c" }: { color?: string }) {
  return (
    <svg viewBox="0 0 120 65" fill="none" className="h-full w-full" aria-hidden="true">
      <path d="M0 60A60 60 0 0 1 120 60Z" fill={color} />
    </svg>
  );
}

function OffsetSquare({ color = "#e6b72e" }: { color?: string }) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className="h-full w-full" aria-hidden="true">
      <path d="M12 34L34 12H108V86L86 108H12Z" fill="#303030" />
      <path d="M12 34L34 12H108L86 34Z" fill="#050505" />
      <rect x="34" y="12" width="74" height="74" fill={color} />
    </svg>
  );
}

/** Mantener el motivo escalonado original, pero como detalle aislado, no como patrón repetido. */
function Staggered() {
  return (
    <svg viewBox="0 0 195 165" fill="none" className="h-full w-full" aria-hidden="true">
      <path d="M8 46L36 18H69V51L41 79H8Z" fill="#262626" />
      <rect x="36" y="18" width="33" height="33" fill="#e6b72e" />
      <path d="M65 94L93 66H126V99L98 127H65Z" fill="#262626" />
      <rect x="93" y="66" width="33" height="33" fill="#2896a4" />
      <path d="M122 141L150 113H183V146L155 164H122Z" fill="#262626" />
      <rect x="150" y="113" width="33" height="33" fill="#d13439" />
    </svg>
  );
}

export default function BackgroundOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Sobre mí: una curva grande recortada, sin dibujar un aro completo. */}
      <div className="absolute -right-9 top-[15%] h-[150px] w-[150px] rotate-[16deg] opacity-[0.13] sm:right-[2%] sm:h-[235px] sm:w-[235px]">
        <QuarterCircle color="#2896a4" ring />
      </div>

      {/* Recuperamos la secuencia escalonada anterior, solo una vez. */}
      <div className="absolute -left-7 top-[25%] h-[130px] w-[158px] -rotate-[12deg] opacity-[0.24] sm:left-[3%] sm:h-[165px] sm:w-[195px]">
        <Staggered />
      </div>

      {/* Un cuadrado desplazado, separado del resto por mucho aire. */}
      <div className="absolute right-[5%] top-[35%] h-14 w-14 rotate-[8deg] opacity-[0.19] sm:h-20 sm:w-20">
        <OffsetSquare color="#ea743c" />
      </div>

      {/* Servicios: arco abierto con una sola pieza geométrica cerca. */}
      <div className="absolute -left-14 top-[43%] h-[175px] w-[175px] -rotate-[27deg] opacity-[0.14] sm:left-[1%] sm:h-[220px] sm:w-[220px]">
        <QuarterCircle color="#e6b72e" ring />
      </div>
      <div className="absolute left-[16%] top-[46%] h-px w-24 -rotate-[18deg] bg-white/[0.09] sm:w-36" />

      {/* Una pieza pequeña turquesa, sin grilla alrededor. */}
      <div className="absolute right-[10%] top-[51%] h-12 w-12 -rotate-[11deg] opacity-[0.22] sm:h-[68px] sm:w-[68px]">
        <OffsetSquare color="#2896a4" />
      </div>

      {/* Proceso: semicírculo aislado, desplazado hacia un lateral. */}
      <div className="absolute -right-7 top-[60%] h-[90px] w-[170px] rotate-[90deg] opacity-[0.15] sm:right-[3%] sm:h-[115px] sm:w-[215px]">
        <HalfCircle color="#d13439" />
      </div>

      {/* Dos pequeños acentos recuperados: línea y figura sólida. */}
      <div className="absolute left-[7%] top-[67%] h-[14px] w-[68px] -rotate-[22deg] bg-[#ea743c]/[0.14] sm:w-[106px]" />
      <div className="absolute left-[14%] top-[70%] h-px w-28 -rotate-[15deg] bg-white/[0.075]" />

      {/* Tecnologías: cuarto de círculo grande, sin mosaico completo. */}
      <div className="absolute -left-10 top-[76%] h-[155px] w-[155px] rotate-[186deg] opacity-[0.16] sm:left-[2%] sm:h-[205px] sm:w-[205px]">
        <QuarterCircle color="#ea743c" />
      </div>

      {/* Contacto: piezas desiguales repartidas, nunca formando un bloque. */}
      <div className="absolute right-[7%] top-[84%] h-[52px] w-[52px] rotate-[18deg] opacity-[0.19] sm:h-[76px] sm:w-[76px]">
        <OffsetSquare color="#d13439" />
      </div>
      <div className="absolute right-[17%] top-[89%] h-[90px] w-[90px] -rotate-[50deg] opacity-[0.12] sm:h-[130px] sm:w-[130px]">
        <QuarterCircle color="#2896a4" ring />
      </div>
      <div className="absolute left-[9%] top-[92%] h-px w-[108px] rotate-[12deg] bg-white/[0.09]" />
    </div>
  );
}
