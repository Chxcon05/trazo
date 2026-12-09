// Ilustraciones generativas para las tarjetas de proyecto (sin imágenes externas).
// Sustitúyelas por capturas reales con next/image cuando tengas proyectos.

import { BRAND as C } from "@/lib/palette";

export function ArtWaves() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill={C.aciano} />
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          d={`M -20 ${60 + i * 34} Q 100 ${30 + i * 34} 200 ${60 + i * 34} T 420 ${60 + i * 34}`}
          stroke={C.crema}
          strokeOpacity={0.15 + (i % 4) * 0.2}
          strokeWidth="6"
          fill="none"
        />
      ))}
      <circle cx="290" cy="130" r="54" fill={C.arcilla} />
    </svg>
  );
}

export function ArtLetter() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill={C.arcilla} />
      <text
        x="200"
        y="380"
        textAnchor="middle"
        fontSize="420"
        fontStyle="italic"
        fill={C.crema}
        style={{ fontFamily: "var(--font-instrument)" }}
      >
        h
      </text>
      <rect x="40" y="420" width="320" height="10" rx="5" fill={C.pizarra} />
    </svg>
  );
}

export function ArtBars() {
  const heights = [120, 220, 160, 300, 250, 360, 280];
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill={C.pizarra} />
      {heights.map((h, i) => (
        <rect key={i} x={30 + i * 50} y={440 - h} width="36" height={h} rx="18" fill={i === 5 ? C.acero : C.crema} fillOpacity={i === 5 ? 1 : 0.18} />
      ))}
      <path d="M 48 330 L 98 230 L 148 290 L 198 150 L 248 200 L 298 90 L 348 160" stroke={C.acero} strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function ArtArches() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill={C.crema} />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${40 + i * 110} 500 V ${260 - i * 40} a 50 50 0 0 1 100 0 V 500 Z`}
          fill={[C.arcilla, C.acero, C.pizarra][i]}
        />
      ))}
      <circle cx="320" cy="90" r="36" fill={C.aciano} />
    </svg>
  );
}

export function ArtStripes() {
  const cols = [C.arcilla, C.aciano, C.crema, C.acero];
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill={C.pizarra} />
      <g transform="rotate(-30 200 250)">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="-200" y={-100 + i * 64} width="800" height="34" fill={cols[i % 4]} />
        ))}
      </g>
      <circle cx="200" cy="250" r="90" fill={C.crema} />
      <text x="200" y="268" textAnchor="middle" fontSize="52" fontWeight="800" fill={C.pizarra}>
        RN
      </text>
    </svg>
  );
}
