"use client";

import { useId } from "react";

type MatchstickSquareProps = {
  lit: number;
};

type Match = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  hx: number;
  hy: number;
  tilt: number;
};

const MATCHES: Match[] = [
  { x1: 24, y1: 78, x2: 24, y2: 30, hx: 24, hy: 24, tilt: 0.8 },
  { x1: 30, y1: 24, x2: 70, y2: 24, hx: 76, hy: 24, tilt: -1.1 },
  { x1: 76, y1: 30, x2: 76, y2: 70, hx: 76, hy: 76, tilt: 0.6 },
  { x1: 70, y1: 76, x2: 30, y2: 76, hx: 24, hy: 76, tilt: -0.9 },
  { x1: 35, y1: 65, x2: 64, y2: 36, hx: 67, hy: 33, tilt: -1.4 },
];

export function MatchstickSquare({ lit }: MatchstickSquareProps) {
  const gradId = `match-head-${useId().replace(/[:]/g, "")}`;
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
      <defs>
        <radialGradient id={gradId} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#f4937c" />
          <stop offset="42%" stopColor="#d84834" />
          <stop offset="100%" stopColor="#8e2419" />
        </radialGradient>
      </defs>

      {MATCHES.map((match, indice) => {
        const activo = indice < encendidos;

        return (
          <g key={indice} transform={`rotate(${match.tilt} 50 50)`}>
            <g
              className="matchstick__ghost"
              style={{
                opacity: activo ? 0 : 1,
                transition: "opacity 260ms ease",
              }}
            >
              <line
                x1={match.x1}
                y1={match.y1}
                x2={match.x2}
                y2={match.y2}
                stroke="rgba(2,10,6,0.38)"
                strokeWidth={6.8}
                strokeLinecap="round"
              />
              <line
                x1={match.x1}
                y1={match.y1}
                x2={match.x2}
                y2={match.y2}
                stroke="rgba(243,234,216,0.06)"
                strokeWidth={4.6}
                strokeLinecap="round"
              />
              <circle
                cx={match.hx}
                cy={match.hy}
                r={4.6}
                fill="rgba(2,10,6,0.16)"
              />
            </g>

            <g
              className="matchstick__active"
              style={{
                opacity: activo ? 1 : 0,
                transition: "opacity 260ms ease",
              }}
            >
              <line
                x1={match.x1}
                y1={match.y1}
                x2={match.x2}
                y2={match.y2}
                stroke="#4d2d18"
                strokeWidth={8}
                strokeLinecap="round"
              />
              <line
                x1={match.x1}
                y1={match.y1}
                x2={match.x2}
                y2={match.y2}
                stroke="#9e6d40"
                strokeWidth={6}
                strokeLinecap="round"
              />
              <line
                x1={match.x1}
                y1={match.y1}
                x2={match.x2}
                y2={match.y2}
                stroke="#d4a66d"
                strokeWidth={4.3}
                strokeLinecap="round"
              />
              <line
                x1={match.x1}
                y1={match.y1}
                x2={match.x2}
                y2={match.y2}
                stroke="#f8deb4"
                strokeWidth={1.15}
                strokeLinecap="round"
                opacity={0.62}
              />
              <circle
                cx={match.hx}
                cy={match.hy}
                r={6.1}
                fill={`url(#${gradId})`}
                stroke="#6f1a12"
                strokeWidth={0.8}
              />
              <circle
                cx={match.hx - 1.5}
                cy={match.hy - 1.8}
                r={1.8}
                fill="#ffc0b2"
                opacity={0.72}
              />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
