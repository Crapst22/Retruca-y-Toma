export type PuntosObjetivo = 15 | 24 | 30;

export const PUNTOS_OBJETIVO: PuntosObjetivo[] = [15, 24, 30];

export function esPuntosObjetivo(valor: unknown): valor is PuntosObjetivo {
  return valor === 15 || valor === 24 || valor === 30;
}

export const NOMBRES_STORAGE_KEY = "retruca-y-toma-nombres";
export const MAX_NOMBRE_EQUIPO = 18;

export type NombresEquipos = {
  nosotros: string;
  ellos: string;
};

export const NOMBRES_POR_DEFECTO: NombresEquipos = {
  nosotros: "nosotros",
  ellos: "ellos",
};

export function normalizarNombreEquipo(
  valor: unknown,
  fallback: string,
): string {
  if (typeof valor !== "string") return fallback;
  const limpio = valor.trim().slice(0, MAX_NOMBRE_EQUIPO);
  return limpio.length > 0 ? limpio : fallback;
}

export function normalizarNombres(valor: unknown): NombresEquipos {
  if (typeof valor !== "object" || valor === null) return NOMBRES_POR_DEFECTO;
  const registro = valor as Record<string, unknown>;
  return {
    nosotros: normalizarNombreEquipo(registro.nosotros, NOMBRES_POR_DEFECTO.nosotros),
    ellos: normalizarNombreEquipo(registro.ellos, NOMBRES_POR_DEFECTO.ellos),
  };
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
