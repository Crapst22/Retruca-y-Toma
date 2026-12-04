export type PuntosObjetivo = 15 | 24 | 30;

export const PUNTOS_OBJETIVO: PuntosObjetivo[] = [15, 24, 30];

export function esPuntosObjetivo(valor: unknown): valor is PuntosObjetivo {
  return valor === 15 || valor === 24 || valor === 30;
}

export function cuadradosParaObjetivo(objetivo: PuntosObjetivo): number {
  return Math.ceil(objetivo / 5);
}

export function cuadradosMalas(objetivo: PuntosObjetivo): number {
  const total = cuadradosParaObjetivo(objetivo);
  return Math.min(3, total);
}

export function cuadradosBuenas(objetivo: PuntosObjetivo): number {
  return cuadradosParaObjetivo(objetivo) - cuadradosMalas(objetivo);
}

export function fosforosEncendidos(puntaje: number, indiceCuadrado: number): number {
  const restantes = puntaje - indiceCuadrado * 5;
  return Math.max(0, Math.min(5, restantes));
}

export function limitar(valor: number, minimo: number, maximo: number): number {
  return Math.min(maximo, Math.max(minimo, valor));
}
