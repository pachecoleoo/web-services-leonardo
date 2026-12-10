/**
 * Geometría Bauhaus de bajo contraste sobre el lienzo continuo.
 * Motivos pequeños de cuadrados, escaleras, cuartos de círculo y arcos modulares.
 * Sin redondeles gigantes ni fondos repetidos por sección.
 */
const steps = [
  { x: 0, y: 0, color: "#d13439" },
  { x: 1, y: 0, color: "#e6b72e" },
  { x: 2, y: 0, color: "#2896a4" },
  { x: 0, y: 1, color: "#e6b72e" },
  { x: 1, y: 1, color: "#2896a4" },
  { x: 2, y: 1, color: "#d13439" },
  { x: 0, y: 2, color: "#2896a4" },
  { x: 1, y: 2, color: "#d13439" },
  { x: 2, y: 2, color: "#e6b72e" },
];

function SteppedPattern() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden="true">
      {steps.map(({ x, y, color }) => (
        <g key={`${x}-${y}`} transform={`translate(${x * 76 + 7} ${y * 76 + 7})`}>
          <path d="M0 31L31 0H66V35L35 66H0Z" fill="#303030" fillOpacity=".7" />
          <path d="M0 31L31 0H66L35 31Z" fill="#050505" fillOpacity=".75" />
          <rect x="31" y="0" width="35" height="35" fill={color} />
        </g>
      ))}
    </svg>
  );
}

function ModularPattern() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M8 80A72 72 0 0 1 80 8V80Z" fill="#2896a4" />
      <path d="M88 8H160V80H88Z" fill="#ea743c" />
      <path d="M168 8H232V72H168Z" fill="#e6b72e" />
      <path d="M8 88H80V160H8Z" fill="#d13439" />
      <path d="M88 88A72 72 0 0 1 160 160H88Z" fill="#e6b72e" />
      <path d="M168 88A64 64 0 0 1 232 152H168Z" fill="#2896a4" />
      <path d="M8 168A64 64 0 0 1 72 232H8Z" fill="#ea743c" />
      <path d="M88 168H160V232H88Z" fill="#2896a4" />
      <path d="M168 168H232V232H168Z" fill="#d13439" />
      <path d="M80 8V232M160 8V232M8 80H232M8 160H232" stroke="#080808" strokeWidth="6" />
      <circle cx="196" cy="196" r="21" fill="#080808" />
    </svg>
  );
}

function DiagonalPattern() {
  return (
    <svg viewBox="0 0 220 230" className="h-full w-full" fill="none" aria-hidden="true">
      {[
        { x: 8, y: 6, color: "#e6b72e" },
        { x: 65, y: 6, color: "#2896a4" },
        { x: 65, y: 63, color: "#d13439" },
        { x: 122, y: 63, color: "#e6b72e" },
        { x: 122, y: 120, color: "#2896a4" },
        { x: 179, y: 120, color: "#d13439" },
      ].map(({ x, y, color }, i) => (
        <g key={i}>
          <path d={`M${x} ${y + 30}L${x + 30} ${y}H${x + 52}V${y + 52}H${x}Z`} fill="#303030" />
          <path d={`M${x} ${y + 30}L${x + 30} ${y}H${x + 52}L${x + 22} ${y + 30}Z`} fill="#050505" />
          <rect x={x + 22} y={y} width="30" height="30" fill={color} />
        </g>
      ))}
    </svg>
  );
}


/** Cuartos de círculo y anillos segmentados, como los módulos del afiche de referencia. */
function CurvedPattern() {
  const palette = ["#2896a4", "#ea743c", "#e6b72e", "#d13439", "#627044"];
  const cells = [
    [0, 0, 0], [1, 0, 1], [2, 0, 2], [3, 0, 3],
    [0, 1, 4], [1, 1, 2], [2, 1, 0], [3, 1, 1],
    [0, 2, 3], [1, 2, 0], [2, 2, 4], [3, 2, 2],
    [0, 3, 1], [1, 3, 3], [2, 3, 2], [3, 3, 0],
  ];
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden="true">
      {cells.map(([x, y, tone], index) => {
        const rotation = (index % 4) * 90;
        const color = palette[tone];
        return (
          <g key={index} transform={`translate(${x * 60} ${y * 60}) rotate(${rotation} 30 30)`}>
            {index % 5 === 0 ? (
              <circle cx="30" cy="30" r="26" fill={color} />
            ) : index % 3 === 0 ? (
              <>
                <path d="M0 60A60 60 0 0 1 60 0V60Z" fill={color} />
                <path d="M21 60A39 39 0 0 1 60 21V60Z" fill="#090909" />
              </>
            ) : (
              <>
                <path d="M0 60A60 60 0 0 1 60 0V60Z" fill={color} />
                <path d="M0 0A60 60 0 0 1 60 60H0Z" fill={palette[(tone + 2) % palette.length]} fillOpacity=".48" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function BackgroundOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Motivos editoriales pequeños. Colocados cerca de los márgenes. */}
      <div className="absolute -left-7 top-[24%] h-[160px] w-[160px] -rotate-6 opacity-[0.19] sm:left-[1.5%] sm:h-[195px] sm:w-[195px]">
        <SteppedPattern />
      </div>

      <div className="absolute -right-10 top-[43%] h-[165px] w-[165px] rotate-12 opacity-[0.16] sm:right-[2%] sm:h-[200px] sm:w-[200px]">
        <ModularPattern />
      </div>

      <div className="absolute -left-5 top-[59%] h-[150px] w-[150px] rotate-[-9deg] opacity-[0.20] sm:left-[2%] sm:h-[205px] sm:w-[205px]">
        <DiagonalPattern />
      </div>

      <div className="absolute -right-8 top-[78%] h-[126px] w-[126px] rotate-[7deg] opacity-[0.13] sm:right-[4%] sm:h-[150px] sm:w-[150px]">
        <SteppedPattern />
      </div>

      {/* Módulos curvos pequeños: arcos, cuartos de círculo y discos dentro de una grilla. */}
      <div className="absolute -right-8 top-[18%] h-[165px] w-[165px] rotate-[8deg] opacity-[0.18] sm:right-[2%] sm:h-[210px] sm:w-[210px]">
        <CurvedPattern />
      </div>
      <div className="absolute -left-10 top-[69%] h-[150px] w-[150px] -rotate-[9deg] opacity-[0.16] sm:left-[1%] sm:h-[185px] sm:w-[185px]">
        <CurvedPattern />
      </div>

      {/* Acentos lineales del diseño anterior. */}
      <div className="absolute right-[9%] top-[53%] h-[165px] w-px rotate-[16deg] bg-gradient-to-b from-transparent via-white/[0.10] to-transparent" />
      <div className="absolute left-[13%] top-[74%] h-px w-28 -rotate-[15deg] bg-white/[0.075]" />
    </div>
  );
}
