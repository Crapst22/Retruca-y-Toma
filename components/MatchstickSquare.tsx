"use client";

type MatchstickSquareProps = {
  lit: number;
};

type Match = {
  cx: number;
  cy: number;
  length: number;
  angle: number;
  tilt: number;
};

const MATCHES: Match[] = [
  { cx: 24, cy: 52, length: 58, angle: 0, tilt: 0.8 },
  { cx: 50, cy: 24, length: 56, angle: 90, tilt: -1.1 },
  { cx: 76, cy: 52, length: 58, angle: 180, tilt: 0.6 },
  { cx: 50, cy: 76, length: 56, angle: 270, tilt: -0.9 },
  { cx: 49.5, cy: 50, length: 54, angle: 48, tilt: -1.4 },
];

const MATCH_WIDTH = 18;

export function MatchstickSquare({ lit }: MatchstickSquareProps) {
  const encendidos = Math.max(0, Math.min(5, lit));

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      className="matchstick h-full w-full overflow-visible"
      data-lit={encendidos}
      aria-hidden="true"
      focusable="false"
    >
      {MATCHES.map((match, indice) => {
        const activo = indice < encendidos;
        const x = match.cx - MATCH_WIDTH / 2;
        const y = match.cy - match.length / 2;

        return (
          <g key={indice} transform={`rotate(${match.tilt} 50 50)`}>
            <image
              href="/fosforo.webp"
              x={x}
              y={y}
              width={MATCH_WIDTH}
              height={match.length}
              preserveAspectRatio="xMidYMid meet"
              transform={`rotate(${match.angle} ${match.cx} ${match.cy})`}
              style={{
                opacity: activo ? 0 : 0.2,
                filter: "grayscale(1) brightness(0.45)",
                transition: "opacity 260ms ease",
              }}
            />
            <image
              href="/fosforo.webp"
              x={x}
              y={y}
              width={MATCH_WIDTH}
              height={match.length}
              preserveAspectRatio="xMidYMid meet"
              transform={`rotate(${match.angle} ${match.cx} ${match.cy})`}
              style={{
                opacity: activo ? 1 : 0,
                transition: "opacity 260ms ease",
                filter: "drop-shadow(0 2px 1.5px rgba(2,10,6,0.55))",
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}
