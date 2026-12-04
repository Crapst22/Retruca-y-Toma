import { TOTAL_CARTAS } from "@/lib/cards";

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
