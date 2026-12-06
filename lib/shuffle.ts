import { TOTAL_CARTAS } from "@/lib/cards";

export const SHUFFLE_DURATION_MS = 1000;
export const SHUFFLE_TOTAL_MS = 1150;
export const SHUFFLE_VISIBLE_CARDS = 18;
export const SHUFFLE_MIN_CARDS = 12;
export const SHUFFLE_MAX_CARDS = 20;
export const SHUFFLE_MIN_MS = 700;
export const SHUFFLE_MAX_MS = 1100;

export function mezclar<T>(entrada: readonly T[]): T[] {
  const copia = [...entrada];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function nuevoOrdenDeMazo(): number[] {
  return mezclar(Array.from({ length: TOTAL_CARTAS }, (_, indice) => indice));
}
