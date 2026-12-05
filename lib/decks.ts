import { CARTAS_RETRUCA } from "@/lib/cards";

export const MAX_CARTAS_POR_MAZO = 60;
export const MAZO_BASE_ID = "mazo-base";
export const MAZOS_STORAGE_KEY = "mazos";
export const MAZO_ACTIVO_STORAGE_KEY = "mazoActivoId";

export type Mazo = {
  id: string;
  nombre: string;
  cartas: string[];
  esOriginal?: boolean;
};

export function crearMazoBase(): Mazo {
  return {
    id: MAZO_BASE_ID,
    nombre: "Mazo Base",
    cartas: [...CARTAS_RETRUCA],
    esOriginal: true,
  };
}

export function mazosPorDefecto(): Mazo[] {
  return [crearMazoBase()];
}

export function generarIdMazo(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `mazo-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function normalizarCartas(valor: unknown): string[] {
  if (!Array.isArray(valor)) return [];

  return valor
    .filter((carta): carta is string => typeof carta === "string")
    .map((carta) => carta.trim())
    .filter((carta) => carta.length > 0)
    .slice(0, MAX_CARTAS_POR_MAZO);
}

export function normalizarMazos(valor: unknown): Mazo[] {
  if (!Array.isArray(valor)) return mazosPorDefecto();

  const mazos: Mazo[] = [];
  const ids = new Set<string>();

  for (const item of valor) {
    if (typeof item !== "object" || item === null) continue;

    const registro = item as Record<string, unknown>;
    const id =
      typeof registro.id === "string" && registro.id.trim().length > 0
        ? registro.id.trim()
        : generarIdMazo();

    if (ids.has(id)) continue;
    ids.add(id);

    const nombre =
      typeof registro.nombre === "string" && registro.nombre.trim().length > 0
        ? registro.nombre.trim().slice(0, 48)
        : "Mazo sin nombre";

    mazos.push({
      id,
      nombre,
      cartas: normalizarCartas(registro.cartas),
      esOriginal: registro.esOriginal === true,
    });
  }

  let baseIndex = mazos.findIndex((mazo) => mazo.id === MAZO_BASE_ID);
  if (baseIndex === -1) {
    baseIndex = mazos.findIndex((mazo) => mazo.esOriginal === true);
  }

  if (baseIndex === -1) {
    mazos.unshift(crearMazoBase());
    baseIndex = 0;
  }

  return mazos.map((mazo, indice) =>
    indice === baseIndex
      ? {
          ...mazo,
          id: MAZO_BASE_ID,
          nombre: mazo.nombre || "Mazo Base",
          esOriginal: true,
        }
      : { ...mazo, esOriginal: false },
  );
}

export function mazoBaseModificado(mazo: Mazo): boolean {
  if (mazo.cartas.length !== CARTAS_RETRUCA.length) return true;
  return mazo.cartas.some((carta, indice) => carta !== CARTAS_RETRUCA[indice]);
}
