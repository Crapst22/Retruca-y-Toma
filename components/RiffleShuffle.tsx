"use client";

import type { CSSProperties } from "react";

import { cn } from "@/lib/cx";
import {
  SHUFFLE_DURATION_MS,
  SHUFFLE_MAX_CARDS,
  SHUFFLE_MAX_MS,
  SHUFFLE_MIN_CARDS,
  SHUFFLE_MIN_MS,
  SHUFFLE_VISIBLE_CARDS,
} from "@/lib/shuffle";

type RiffleShuffleProps = {
  /** Duración total aproximada de la animación, entre 700 y 1100 ms. */
  duration?: number;
  /** Cantidad de cartas animadas, entre 12 y 20. */
  cardCount?: number;
  className?: string;
};

type RiffleStyle = CSSProperties & {
  [clave: `--riffle-${string}`]: string;
};

function limitar(valor: number, minimo: number, maximo: number): number {
  return Math.min(maximo, Math.max(minimo, valor));
}

export function RiffleShuffle({
  duration = SHUFFLE_DURATION_MS,
  cardCount = SHUFFLE_VISIBLE_CARDS,
  className,
}: RiffleShuffleProps) {
  const total = Math.round(
    limitar(cardCount, SHUFFLE_MIN_CARDS, SHUFFLE_MAX_CARDS),
  );
  const duracion = Math.round(
    limitar(duration, SHUFFLE_MIN_MS, SHUFFLE_MAX_MS),
  );
  const porMitad = Math.ceil(total / 2);
  const centroMitad = (porMitad - 1) / 2;
  const separacion = 44;
  const retardoBase = Math.round(duracion * 0.18);
  const paso = Math.round((duracion * 0.3) / Math.max(total - 1, 1));
  const duracionCarta = Math.max(
    340,
    duracion - retardoBase - paso * (total - 1),
  );

  const cartas = Array.from({ length: total }, (_, indice) => {
    const esIzquierda = indice % 2 === 0;
    const posicion = Math.floor(indice / 2);
    const pila = posicion - centroMitad;
    const direccion = esIzquierda ? -1 : 1;
    const xFinal = (indice - (total - 1) / 2) * 0.7;
    const yFinal = -indice * 0.45;

    const estiloCarta: RiffleStyle = {
      "--riffle-delay": `${retardoBase + indice * paso}ms`,
      "--riffle-duration": `${duracionCarta}ms`,
      "--riffle-lift-x": `${(-direccion * separacion * 0.22 + xFinal * 0.15).toFixed(2)}px`,
      "--riffle-lift-y": `${(-10 - posicion * 0.7).toFixed(2)}px`,
      "--riffle-mid-x": `${(-direccion * separacion * 0.55 + xFinal * 0.45).toFixed(2)}px`,
      "--riffle-mid-y": `${(-17 - posicion * 0.35).toFixed(2)}px`,
      "--riffle-end-x": `${(-direccion * separacion + xFinal).toFixed(2)}px`,
      "--riffle-end-y": `${yFinal.toFixed(2)}px`,
      "--riffle-land-y": `${(yFinal + 2.5).toFixed(2)}px`,
      "--riffle-rot-from": `${(direccion * 1.4).toFixed(2)}deg`,
      "--riffle-rot-lift": `${(direccion * (2.6 - posicion * 0.12)).toFixed(2)}deg`,
      "--riffle-rot-mid": `${(direccion * 1.1).toFixed(2)}deg`,
      "--riffle-rot-end": `${(-direccion * 1.2).toFixed(2)}deg`,
    };

    const estiloSlot: RiffleStyle = {
      "--riffle-split-x": `${direccion * separacion}px`,
      "--riffle-split-y": `${(pila * 2.4).toFixed(2)}px`,
      zIndex: indice + 1,
    };

    return (
      <span
        key={indice}
        className="riffle__slot"
        style={estiloSlot}
        aria-hidden="true"
      >
        <span
          className={cn(
            "riffle__card",
            esIzquierda ? "riffle__card--left" : "riffle__card--right",
          )}
          style={estiloCarta}
        />
      </span>
    );
  });

  return (
    <span
      className={cn("riffle", className)}
      style={
        {
          "--riffle-split-duration": `${Math.round(duracion * 0.15)}ms`,
        } as RiffleStyle
      }
      role="img"
      aria-label="Barajando el mazo con una mezcla americana"
    >
      <span className="riffle__shadow" aria-hidden="true" />
      {cartas}
    </span>
  );
}
