"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { CARTAS_RETRUCA, TOTAL_CARTAS } from "@/lib/cards";
import {
  cuadradosMalas,
  esPuntosObjetivo,
  limitar,
  type PuntosObjetivo,
} from "@/lib/game";
import { nuevoOrdenDeMazo } from "@/lib/shuffle";

const STORAGE_KEY = "retruca-y-toma-state";

export type Equipo = "nosotros" | "ellos";
export type Ganador = Equipo | "empate" | null;

export type GameState = {
  nosotros: number;
  ellos: number;
  puntosObjetivo: PuntosObjetivo;
  deck: number[];
  currentIndex: number;
  started: boolean;
};

function ordenBase(): number[] {
  return Array.from({ length: TOTAL_CARTAS }, (_, indice) => indice);
}

function estadoInicial(): GameState {
  return {
    nosotros: 0,
    ellos: 0,
    puntosObjetivo: 30,
    deck: ordenBase(),
    currentIndex: 0,
    started: false,
  };
}

function numeroSeguro(valor: unknown): number {
  return typeof valor === "number" && Number.isFinite(valor) ? valor : 0;
}

function mazoValido(valor: unknown): number[] | null {
  if (!Array.isArray(valor) || valor.length !== TOTAL_CARTAS) return null;

  const vistos = new Set<number>();
  for (const carta of valor) {
    if (
      typeof carta !== "number" ||
      !Number.isInteger(carta) ||
      carta < 0 ||
      carta >= TOTAL_CARTAS ||
      vistos.has(carta)
    ) {
      return null;
    }
    vistos.add(carta);
  }

  return valor as number[];
}

function normalizarEstado(valor: unknown): GameState {
  if (typeof valor !== "object" || valor === null) {
    return { ...estadoInicial(), deck: nuevoOrdenDeMazo() };
  }

  const guardado = valor as Record<string, unknown>;
  const puntosObjetivo = esPuntosObjetivo(guardado.puntosObjetivo)
    ? guardado.puntosObjetivo
    : 30;

  const deck = mazoValido(guardado.deck) ?? nuevoOrdenDeMazo();
  const started = guardado.started === true;

  return {
    nosotros: limitar(Math.round(numeroSeguro(guardado.nosotros)), 0, puntosObjetivo),
    ellos: limitar(Math.round(numeroSeguro(guardado.ellos)), 0, puntosObjetivo),
    puntosObjetivo,
    deck,
    started,
    currentIndex: started
      ? limitar(Math.round(numeroSeguro(guardado.currentIndex)), 0, TOTAL_CARTAS - 1)
      : 0,
  };
}

function estadoConMazoNuevo(): GameState {
  return { ...estadoInicial(), deck: nuevoOrdenDeMazo() };
}

export function useTrucoGame() {
  const [state, setState] = useState<GameState>(estadoInicial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let siguiente: GameState;

    try {
      const guardado = window.localStorage.getItem(STORAGE_KEY);
      siguiente = guardado
        ? normalizarEstado(JSON.parse(guardado))
        : estadoConMazoNuevo();
    } catch {
      siguiente = estadoConMazoNuevo();
    }

    setState(siguiente);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // El juego sigue funcionando aunque el navegador bloquee el almacenamiento.
    }
  }, [state, hydrated]);

  const sumarPunto = useCallback((equipo: Equipo) => {
    setState((previo) => {
      if (previo[equipo] >= previo.puntosObjetivo) return previo;
      return { ...previo, [equipo]: previo[equipo] + 1 };
    });
  }, []);

  const restarPunto = useCallback((equipo: Equipo) => {
    setState((previo) => {
      if (previo[equipo] <= 0) return previo;
      return { ...previo, [equipo]: previo[equipo] - 1 };
    });
  }, []);

  const cambiarObjetivo = useCallback((puntosObjetivo: PuntosObjetivo) => {
    setState((previo) => ({
      ...previo,
      puntosObjetivo,
      nosotros: limitar(previo.nosotros, 0, puntosObjetivo),
      ellos: limitar(previo.ellos, 0, puntosObjetivo),
    }));
  }, []);

  const reiniciarPartida = useCallback(() => {
    setState((previo) => ({
      nosotros: 0,
      ellos: 0,
      puntosObjetivo: previo.puntosObjetivo,
      deck: nuevoOrdenDeMazo(),
      currentIndex: 0,
      started: false,
    }));
  }, []);

  const tirarCarta = useCallback(() => {
    setState((previo) => {
      if (!previo.started) {
        return {
          ...previo,
          started: true,
          currentIndex: 0,
          deck:
            previo.deck.length === TOTAL_CARTAS ? previo.deck : nuevoOrdenDeMazo(),
        };
      }

      if (previo.currentIndex >= TOTAL_CARTAS - 1) {
        return {
          ...previo,
          deck: nuevoOrdenDeMazo(),
          currentIndex: 0,
        };
      }

      return { ...previo, currentIndex: previo.currentIndex + 1 };
    });
  }, []);

  const cartaActual =
    state.started && state.deck.length === TOTAL_CARTAS
      ? CARTAS_RETRUCA[state.deck[state.currentIndex]] ?? null
      : null;

  const numeroCarta = state.started ? state.currentIndex + 1 : 0;

  const ganador = useMemo<Ganador>(() => {
    const ganaNosotros = state.nosotros >= state.puntosObjetivo;
    const ganaEllos = state.ellos >= state.puntosObjetivo;

    if (ganaNosotros && ganaEllos) return "empate";
    if (ganaNosotros) return "nosotros";
    if (ganaEllos) return "ellos";
    return null;
  }, [state.nosotros, state.ellos, state.puntosObjetivo]);

  return {
    ...state,
    hydrated,
    cartaActual,
    numeroCarta,
    totalCartas: TOTAL_CARTAS,
    cuadradosMalas: cuadradosMalas(state.puntosObjetivo),
    ganador,
    sumarPunto,
    restarPunto,
    cambiarObjetivo,
    reiniciarPartida,
    tirarCarta,
  };
}
