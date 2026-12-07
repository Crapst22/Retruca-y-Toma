"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { CARTAS_RETRUCA } from "@/lib/cards";
import {
  MAZO_ACTIVO_STORAGE_KEY,
  MAZO_BASE_ID,
  MAZOS_STORAGE_KEY,
  MAX_CARTAS_POR_MAZO,
  crearMazoBase,
  generarIdMazo,
  mazosPorDefecto,
  normalizarMazos,
  type Mazo,
} from "@/lib/decks";
import {
  NOMBRES_POR_DEFECTO,
  NOMBRES_STORAGE_KEY,
  cuadradosMalas,
  esPuntosObjetivo,
  limitar,
  normalizarNombres,
  type NombresEquipos,
  type PuntosObjetivo,
} from "@/lib/game";
import { SHUFFLE_TOTAL_MS, mezclar } from "@/lib/shuffle";

const STORAGE_KEY = "retruca-y-toma-state";

export type Equipo = "nosotros" | "ellos";
export type Ganador = Equipo | "empate" | null;

export type GameState = {
  nosotros: number;
  ellos: number;
  puntosObjetivo: PuntosObjetivo;
  deck: string[];
  deckMazoId: string;
  currentIndex: number;
  started: boolean;
};

function estadoInicial(): GameState {
  return {
    nosotros: 0,
    ellos: 0,
    puntosObjetivo: 30,
    deck: [],
    deckMazoId: "",
    currentIndex: 0,
    started: false,
  };
}

function numeroSeguro(valor: unknown): number {
  return typeof valor === "number" && Number.isFinite(valor) ? valor : 0;
}

function cartasValidas(valor: unknown): string[] | null {
  if (!Array.isArray(valor)) return null;
  if (!valor.every((carta) => typeof carta === "string")) return null;
  return valor as string[];
}

function estadoConMazo(mazo: Mazo): GameState {
  return {
    ...estadoInicial(),
    deck: mezclar(mazo.cartas),
    deckMazoId: mazo.id,
  };
}

function normalizarEstado(
  valor: unknown,
  mazos: Mazo[],
  mazoActivoId: string,
): GameState {
  const activo = mazos.find((mazo) => mazo.id === mazoActivoId) ?? mazos[0];
  const base = estadoConMazo(activo);

  if (typeof valor !== "object" || valor === null) {
    return base;
  }

  const guardado = valor as Record<string, unknown>;
  const puntosObjetivo = esPuntosObjetivo(guardado.puntosObjetivo)
    ? guardado.puntosObjetivo
    : 30;

  const deckGuardado = cartasValidas(guardado.deck);
  const deck =
    guardado.deckMazoId === activo.id && deckGuardado
      ? deckGuardado
      : base.deck;
  const started = guardado.started === true && deck.length > 0;

  return {
    nosotros: limitar(Math.round(numeroSeguro(guardado.nosotros)), 0, puntosObjetivo),
    ellos: limitar(Math.round(numeroSeguro(guardado.ellos)), 0, puntosObjetivo),
    puntosObjetivo,
    deck,
    deckMazoId: activo.id,
    started,
    currentIndex: started
      ? limitar(Math.round(numeroSeguro(guardado.currentIndex)), 0, deck.length - 1)
      : 0,
  };
}

export function useTrucoGame() {
  const [state, setState] = useState<GameState>(estadoInicial);
  const [mazos, setMazos] = useState<Mazo[]>(mazosPorDefecto);
  const [mazoActivoId, setMazoActivoId] = useState<string>(MAZO_BASE_ID);
  const [nombres, setNombres] = useState<NombresEquipos>(NOMBRES_POR_DEFECTO);
  const [hydrated, setHydrated] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);

  useEffect(() => {
    let mazosCargados = mazosPorDefecto();
    let activoId = MAZO_BASE_ID;

    try {
      const guardadoMazos = window.localStorage.getItem(MAZOS_STORAGE_KEY);
      if (guardadoMazos) {
        mazosCargados = normalizarMazos(JSON.parse(guardadoMazos));
      }

      const guardadoActivo = window.localStorage.getItem(
        MAZO_ACTIVO_STORAGE_KEY,
      );
      if (
        guardadoActivo &&
        mazosCargados.some((mazo) => mazo.id === guardadoActivo)
      ) {
        activoId = guardadoActivo;
      }
    } catch {
      mazosCargados = mazosPorDefecto();
      activoId = MAZO_BASE_ID;
    }

    const activo =
      mazosCargados.find((mazo) => mazo.id === activoId) ?? mazosCargados[0];

    let siguiente: GameState;

    try {
      const guardado = window.localStorage.getItem(STORAGE_KEY);
      siguiente = guardado
        ? normalizarEstado(JSON.parse(guardado), mazosCargados, activo.id)
        : estadoConMazo(activo);
    } catch {
      siguiente = estadoConMazo(activo);
    }

    let nombresCargados = NOMBRES_POR_DEFECTO;
    try {
      const guardadoNombres = window.localStorage.getItem(NOMBRES_STORAGE_KEY);
      if (guardadoNombres) nombresCargados = normalizarNombres(JSON.parse(guardadoNombres));
    } catch {
      nombresCargados = NOMBRES_POR_DEFECTO;
    }

    setMazos(mazosCargados);
    setMazoActivoId(activo.id);
    setNombres(nombresCargados);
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

  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(MAZOS_STORAGE_KEY, JSON.stringify(mazos));
    } catch {
      // Persistencia opcional.
    }
  }, [mazos, hydrated]);

  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(MAZO_ACTIVO_STORAGE_KEY, mazoActivoId);
    } catch {
      // Persistencia opcional.
    }
  }, [mazoActivoId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(NOMBRES_STORAGE_KEY, JSON.stringify(nombres));
    } catch {
      // Persistencia opcional.
    }
  }, [nombres, hydrated]);

  useEffect(() => {
    if (!isShuffling) return;

    const temporizador = window.setTimeout(() => {
      setState((previo) => ({
        ...previo,
        deck: mezclar(previo.deck),
        currentIndex: 0,
        started: false,
      }));
      setIsShuffling(false);
    }, SHUFFLE_TOTAL_MS);

    return () => window.clearTimeout(temporizador);
  }, [isShuffling]);

  const mazoActivo = useMemo(
    () => mazos.find((mazo) => mazo.id === mazoActivoId) ?? mazos[0],
    [mazos, mazoActivoId],
  );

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

  const renombrarEquipo = useCallback((equipo: Equipo, nombre: string) => {
    const limpio = nombre.trim().slice(0, 18);
    if (!limpio) return;
    setNombres((previo) => ({ ...previo, [equipo]: limpio }));
  }, []);

  const reiniciarPartida = useCallback(() => {
    setIsShuffling(true);
    setState((previo) => ({
      nosotros: 0,
      ellos: 0,
      puntosObjetivo: previo.puntosObjetivo,
      deck: mezclar(mazoActivo.cartas),
      deckMazoId: mazoActivo.id,
      currentIndex: 0,
      started: false,
    }));
  }, [mazoActivo]);

  const shuffleDeck = useCallback(() => {
    if (state.deck.length === 0) return;
    setIsShuffling(true);
  }, [state.deck.length]);

  const tirarCarta = useCallback(() => {
    if (isShuffling) return;
    if (state.deck.length === 0) return;

    if (!state.started) {
      setState((previo) => ({ ...previo, started: true, currentIndex: 0 }));
      return;
    }

    if (state.currentIndex >= state.deck.length - 1) {
      shuffleDeck();
      return;
    }

    setState((previo) => ({
      ...previo,
      currentIndex: previo.currentIndex + 1,
    }));
  }, [
    isShuffling,
    shuffleDeck,
    state.deck.length,
    state.started,
    state.currentIndex,
  ]);

  const jugarConMazo = useCallback(
    (id: string) => {
      const mazo = mazos.find((candidato) => candidato.id === id);
      if (!mazo) return;

      setIsShuffling(true);
      setMazoActivoId(mazo.id);
      setState((previo) => ({
        ...previo,
        deck: mezclar(mazo.cartas),
        deckMazoId: mazo.id,
        currentIndex: 0,
        started: false,
      }));
    },
    [mazos],
  );

  const crearMazo = useCallback(
    (nombre: string, cartasIniciales: string[] = []) => {
      const id = generarIdMazo();
      const nombreLimpio = nombre.trim().slice(0, 48) || "Mazo sin nombre";
      const cartas = cartasIniciales
        .map((carta) => carta.trim())
        .filter((carta) => carta.length > 0)
        .slice(0, MAX_CARTAS_POR_MAZO);

      setMazos((previo) => [
        ...previo,
        { id, nombre: nombreLimpio, cartas },
      ]);

      return id;
    },
    [],
  );

  const renombrarMazo = useCallback((id: string, nombre: string) => {
    const nombreLimpio = nombre.trim().slice(0, 48);
    if (!nombreLimpio) return;

    setMazos((previo) =>
      previo.map((mazo) =>
        mazo.id === id ? { ...mazo, nombre: nombreLimpio } : mazo,
      ),
    );
  }, []);

  const eliminarMazo = useCallback(
    (id: string) => {
      if (id === MAZO_BASE_ID) return;

      const restantes = mazos.filter((mazo) => mazo.id !== id);

      if (id === mazoActivoId) {
        const respaldo =
          restantes.find((mazo) => mazo.id === MAZO_BASE_ID) ?? restantes[0];

        setIsShuffling(false);
        setMazoActivoId(respaldo.id);
        setState((previo) => ({
          ...previo,
          deck: mezclar(respaldo.cartas),
          deckMazoId: respaldo.id,
          currentIndex: 0,
          started: false,
        }));
      }

      setMazos(restantes);
    },
    [mazos, mazoActivoId],
  );

  const agregarCarta = useCallback(
    (id: string, texto: string) => {
      const limpio = texto.trim().slice(0, 280);
      if (!limpio) return false;

      const mazo = mazos.find((candidato) => candidato.id === id);
      if (!mazo || mazo.cartas.length >= MAX_CARTAS_POR_MAZO) return false;

      const cartas = [...mazo.cartas, limpio];

      setMazos((previo) =>
        previo.map((candidato) =>
          candidato.id === id ? { ...candidato, cartas } : candidato,
        ),
      );

      if (id === mazoActivoId) {
        setIsShuffling(false);
        setState((previo) => ({
          ...previo,
          deck: mezclar(cartas),
          deckMazoId: id,
          currentIndex: 0,
          started: false,
        }));
      }

      return true;
    },
    [mazos, mazoActivoId],
  );

  const editarCarta = useCallback(
    (id: string, indice: number, texto: string) => {
      const limpio = texto.trim().slice(0, 280);
      if (!limpio) return false;

      const mazo = mazos.find((candidato) => candidato.id === id);
      if (!mazo || indice < 0 || indice >= mazo.cartas.length) return false;

      const cartas = mazo.cartas.map((carta, posicion) =>
        posicion === indice ? limpio : carta,
      );

      setMazos((previo) =>
        previo.map((candidato) =>
          candidato.id === id ? { ...candidato, cartas } : candidato,
        ),
      );

      if (id === mazoActivoId) {
        setIsShuffling(false);
        setState((previo) => ({
          ...previo,
          deck: mezclar(cartas),
          deckMazoId: id,
          currentIndex: 0,
          started: false,
        }));
      }

      return true;
    },
    [mazos, mazoActivoId],
  );

  const borrarCarta = useCallback(
    (id: string, indice: number) => {
      const mazo = mazos.find((candidato) => candidato.id === id);
      if (!mazo || indice < 0 || indice >= mazo.cartas.length) return;

      const cartas = mazo.cartas.filter(
        (_, posicion) => posicion !== indice,
      );

      setMazos((previo) =>
        previo.map((candidato) =>
          candidato.id === id ? { ...candidato, cartas } : candidato,
        ),
      );

      if (id === mazoActivoId) {
        setIsShuffling(false);
        setState((previo) => ({
          ...previo,
          deck: mezclar(cartas),
          deckMazoId: id,
          currentIndex: 0,
          started: false,
        }));
      }
    },
    [mazos, mazoActivoId],
  );

  const restaurarMazoBase = useCallback(() => {
    const cartas = [...CARTAS_RETRUCA];

    setMazos((previo) =>
      previo.map((mazo) =>
        mazo.id === MAZO_BASE_ID ? { ...mazo, cartas } : mazo,
      ),
    );

    if (mazoActivoId === MAZO_BASE_ID) {
      setIsShuffling(false);
      setState((previo) => ({
        ...previo,
        deck: mezclar(cartas),
        deckMazoId: MAZO_BASE_ID,
        currentIndex: 0,
        started: false,
      }));
    }
  }, [mazoActivoId]);

  const cartaActual = state.started
    ? state.deck[state.currentIndex] ?? null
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
    nombres,
    hydrated,
    isShuffling,
    mazos,
    mazoActivoId,
    mazoActivo,
    cartaActual,
    numeroCarta,
    totalCartas: state.deck.length,
    cuadradosMalas: cuadradosMalas(state.puntosObjetivo),
    ganador,
    sumarPunto,
    restarPunto,
    cambiarObjetivo,
    renombrarEquipo,
    reiniciarPartida,
    shuffleDeck,
    tirarCarta,
    jugarConMazo,
    crearMazo,
    renombrarMazo,
    eliminarMazo,
    agregarCarta,
    editarCarta,
    borrarCarta,
    restaurarMazoBase,
  };
}
