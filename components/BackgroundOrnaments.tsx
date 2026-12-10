/**
 * Ornamentos editoriales Bauhaus, distribuidos libremente en un lienzo.
 * Piezas separadas, conectores finos y curvas integradas. Nunca mosaicos.
 * Esta capa es decorativa y no bloquea las interacciones de la web.
 */

function SteppedBauhaus() {
  const steps = [
    { x: 10, y: 14, color: "#e6b72e" },
    { x: 45, y: 49, color: "#e6b72e" },
    { x: 80, y: 84, color: "#e6b72e" },
    { x: 92, y: 14, color: "#2896a4" },
    { x: 127, y: 49, color: "#2896a4" },
    { x: 162, y: 84, color: "#2896a4" },
    { x: 92, y: 116, color: "#d13439" },
    { x: 127, y: 151, color: "#d13439" },
    { x: 162, y: 186, color: "#d13439" },
  ];

  return (
    <svg viewBox="0 0 220 235" className="h-full w-full" fill="none" aria-hidden="true">
      {steps.map(({ x, y, color }, i) => (
        <g key={i}>
          {/* Escalón de sombra hacia abajo a la derecha. */}
          <path
            d={`M${x + 5} ${y + 12} H${x + 44} V${y + 51} H${x + 17} L${x + 5} ${y + 39} Z`}
            fill="#303030"
          />
          <path
            d={`M${x + 5} ${y + 39} L${x + 17} ${y + 51} H${x + 44} L${x + 32} ${y + 39} Z`}
            fill="#171717"
          />
          <rect x={x} y={y} width="39" height="39" fill={color} />
        </g>
      ))}
    </svg>
  );
}

function CompositionLines() {
  return (
    <svg viewBox="0 0 270 195" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M8 170H256 M130 8V182" stroke="#e9e7df" strokeOpacity=".55" strokeWidth="1.5" />
      <circle cx="130" cy="98" r="70" fill="#2896a4" fillOpacity=".65" />
      <path d="M130 28 A70 70 0 0 0 130 168Z" fill="#d13439" />
      <rect x="127" y="96" width="77" height="71" fill="#ea743c" />
      <circle cx="227" cy="32" r="13" fill="#e6b72e" />
    </svg>
  );
}

function ShapesAndAngles() {
  return (
    <svg viewBox="0 0 260 240" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M26 24H234V216H26Z" stroke="#e9e7df" strokeOpacity=".42" strokeWidth="1.5" />
      <path d="M36 198L144 30L225 198Z" fill="#ea743c" />
      <path d="M36 198L144 30L144 198Z" fill="#e6b72e" />
      <path d="M144 30L225 198H144Z" fill="#2896a4" />
      <path d="M30 208L232 24" stroke="#e9e7df" strokeOpacity=".7" strokeWidth="2" />
      <circle cx="232" cy="24" r="8" fill="#d13439" />
    </svg>
  );
}

function SemicircleAndBars() {
  return (
    <svg viewBox="0 0 250 210" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M20 154A96 96 0 0 1 212 154Z" fill="#2896a4" />
      <path d="M62 154A54 54 0 0 1 170 154Z" fill="#090909" />
      <path d="M20 154H236" stroke="#d9d7d1" strokeOpacity=".55" strokeWidth="2" />
      <rect x="174" y="70" width="44" height="84" fill="#d13439" />
      <rect x="196" y="49" width="32" height="32" fill="#e6b72e" />
      <path d="M20 166V202" stroke="#e9e7df" strokeOpacity=".5" strokeWidth="2" />
    </svg>
  );
}

function FloatingGeometry() {
  return (
    <svg viewBox="0 0 260 220" className="h-full w-full" fill="none" aria-hidden="true">
      <rect x="29" y="32" width="76" height="76" fill="#d13439" />
      <path d="M78 69H233" stroke="#e9e7df" strokeOpacity=".6" strokeWidth="1.5" />
      <circle cx="206" cy="69" r="32" fill="#e6b72e" />
      <path d="M58 198L121 111L183 198Z" fill="#2896a4" />
      <path d="M121 111V198" stroke="#e9e7df" strokeOpacity=".6" strokeWidth="1.5" />
      <circle cx="29" cy="180" r="9" fill="#ea743c" />
    </svg>
  );
}

export default function BackgroundOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Primer ornamento: cuadrados escalonados Bauhaus, como la referencia. */}
      <div className="absolute -right-5 top-[15%] h-[160px] w-[150px] rotate-[4deg] opacity-[0.23] sm:right-[3%] sm:h-[230px] sm:w-[220px]">
        <SteppedBauhaus />
      </div>

      {/* Pieza suelta que ya funcionaba: cuadrado con sombra desplazada. */}
      <div className="absolute -left-8 top-[25%] h-[86px] w-[86px] -rotate-[9deg] opacity-[0.19] sm:left-[4%] sm:h-[130px] sm:w-[130px]">
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M14 45L44 15H114V85L84 115H14Z" fill="#333333" />
          <path d="M14 45L44 15H114L84 45Z" fill="#050505" />
          <rect x="44" y="15" width="70" height="70" fill="#e6b72e" />
        </svg>
      </div>

      {/* Círculo, rectángulo y líneas finas: una sola composición ligera. */}
      <div className="absolute -right-9 top-[37%] h-[130px] w-[180px] rotate-[-9deg] opacity-[0.13] sm:right-[1%] sm:h-[170px] sm:w-[235px]">
        <CompositionLines />
      </div>

      {/* Motivo triangular Bauhaus, hacia el otro lateral. */}
      <div className="absolute -left-8 top-[49%] h-[145px] w-[160px] rotate-[10deg] opacity-[0.15] sm:left-[2%] sm:h-[190px] sm:w-[215px]">
        <ShapesAndAngles />
      </div>

      {/* Línea y acento independiente: deja respirar el contenido. */}
      <div className="absolute right-[8%] top-[57%] h-px w-[138px] -rotate-[19deg] bg-white/[0.10]" />
      <div className="absolute right-[11%] top-[59%] h-4 w-4 rotate-12 bg-[#ea743c]/[0.17]" />

      {/* Semicírculo conectado a barras, no un aro gigante. */}
      <div className="absolute -right-9 top-[68%] h-[125px] w-[160px] rotate-[14deg] opacity-[0.17] sm:right-[3%] sm:h-[165px] sm:w-[205px]">
        <SemicircleAndBars />
      </div>

      {/* Composición flotante asimétrica antes del cierre. */}
      <div className="absolute -left-7 top-[80%] h-[135px] w-[170px] -rotate-[11deg] opacity-[0.16] sm:left-[3%] sm:h-[180px] sm:w-[220px]">
        <FloatingGeometry />
      </div>

      <div className="absolute right-[11%] top-[91%] h-px w-[120px] rotate-[12deg] bg-white/[0.09]" />
      <div className="absolute right-[8%] top-[90%] h-9 w-9 rounded-full bg-[#2896a4]/[0.12]" />
    </div>
  );
}
