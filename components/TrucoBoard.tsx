"use client";

import { useEffect, useState } from "react";

import { useTrucoGame } from "@/hooks/useTrucoGame";
import { cuadradosParaObjetivo } from "@/lib/game";
import { DeckManager } from "./DeckManager";
import { RetrucaDeckCard } from "./RetrucaDeckCard";
import { GearIcon, HelpIcon, PlusIcon, ResetIcon } from "./Icons";
import { ResetConfirmModal } from "./ResetConfirmModal";
import { RulesModal } from "./RulesModal";
import { ScoreColumn } from "./ScoreColumn";
import { SettingsModal } from "./SettingsModal";
import { Copa } from "./Suits";
import { WinnerModal } from "./WinnerModal";

export function TrucoBoard() {
  const {
    nosotros,
    ellos,
    puntosObjetivo,
    hydrated,
    cartaActual,
    numeroCarta,
    totalCartas,
    cuadradosMalas,
    ganador,
    sumarPunto,
    restarPunto,
    cambiarObjetivo,
    reiniciarPartida,
    tirarCarta,
    mazos,
    mazoActivoId,
    jugarConMazo,
    crearMazo,
    renombrarMazo,
    eliminarMazo,
    agregarCarta,
    editarCarta,
    borrarCarta,
    restaurarMazoBase,
  } = useTrucoGame();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);
  const [winnerDismissed, setWinnerDismissed] = useState(false);

  useEffect(() => {
    setWinnerDismissed(false);
  }, [nosotros, ellos, puntosObjetivo]);

  const totalCuadrados = cuadradosParaObjetivo(puntosObjetivo);
  const cuadradosBuenas = totalCuadrados - cuadradosMalas;
  const winnerOpen =
    ganador !== null &&
    !winnerDismissed &&
    !settingsOpen &&
    !resetOpen &&
    !rulesOpen &&
    !managerOpen;

  const cerrarGanador = () => setWinnerDismissed(true);

  const nuevaPartida = () => {
    reiniciarPartida();
    setWinnerDismissed(true);
    setResetOpen(false);
  };

  return (
    <main
      className="app-shell felt table-room relative isolate flex flex-col overflow-hidden text-[#f3ead8]"
      aria-busy={!hydrated}
    >
      <div className="table-rim" aria-hidden="true">
        <span className="table-rim__wood" />
        <span className="table-rim__inlay" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1180px] flex-1 flex-col">
        {managerOpen ? (
          <DeckManager
            mazos={mazos}
            mazoActivoId={mazoActivoId}
            onBack={() => setManagerOpen(false)}
            onCreate={crearMazo}
            onRename={renombrarMazo}
            onDelete={eliminarMazo}
            onAddCard={agregarCarta}
            onEditCard={editarCarta}
            onRemoveCard={borrarCarta}
            onRestoreBase={restaurarMazoBase}
            onPlay={jugarConMazo}
          />
        ) : (
          <>
            <header className="relative z-20 flex shrink-0 items-center justify-between gap-2 px-3 pb-2 pt-[max(0.55rem,env(safe-area-inset-top))] sm:px-5 md:px-6 md:pb-3 md:pt-5 min-[1200px]:pt-6">
              <div className="flex min-w-0 items-center gap-2.5">
                <span aria-hidden="true" className="header-seal hidden sm:flex">
                  <Copa className="h-[1.05rem] w-[1.05rem]" />
                </span>
                <div className="min-w-0">
                  <p className="header-kicker font-display text-[0.56rem] uppercase tracking-[0.18em] text-[#f3ead8]/75 md:text-[0.64rem]">
                    Anotador de truco
                  </p>
                  <h1 className="truncate font-display text-[1.14rem] font-bold leading-none tracking-[0.01em] text-[#f3ead8] md:text-[1.62rem]">
                    Retruca{" "}
                    <span className="font-display font-bold italic text-gold-300">
                      y
                    </span>{" "}
                    Toma
                  </h1>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
                <span className="target-mark">
                  <span className="target-mark__a">A</span>
                  <span className="target-mark__num">{puntosObjetivo}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setManagerOpen(true)}
                  disabled={!hydrated}
                  aria-label="Gestionar mazos"
                  className="icon-btn"
                >
                  <PlusIcon className="h-[1.2rem] w-[1.2rem] md:h-[1.35rem] md:w-[1.35rem]" strokeWidth={2.2} />
                </button>

                <button
                  type="button"
                  onClick={() => setRulesOpen(true)}
                  disabled={!hydrated}
                  aria-label="Cómo se juega"
                  className="icon-btn"
                >
                  <HelpIcon className="h-[1.2rem] w-[1.2rem] md:h-[1.35rem] md:w-[1.35rem]" />
                </button>

                <button
                  type="button"
                  onClick={() => setResetOpen(true)}
                  disabled={!hydrated}
                  aria-label="Reiniciar partida"
                  className="icon-btn"
                >
                  <ResetIcon className="h-[1.1rem] w-[1.1rem] md:h-5 md:w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  disabled={!hydrated}
                  aria-label="Configuración"
                  className="icon-btn"
                >
                  <GearIcon className="h-[1.15rem] w-[1.15rem] md:h-5 md:w-5" />
                </button>
              </div>
            </header>

            <div className="play-grid relative min-h-0 flex-1 px-2 pb-[max(0.4rem,env(safe-area-inset-bottom))] md:mx-6 md:mb-6 md:px-4 md:pb-4">
              <div
                aria-hidden="true"
                className="axis-line pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2"
              />

              <div className="card-area relative z-10 flex items-center justify-center px-1 py-1 md:px-4 md:py-8">
                <RetrucaDeckCard
                  started={hydrated ? Boolean(cartaActual) : false}
                  phrase={cartaActual}
                  cardNumber={numeroCarta}
                  totalCards={totalCartas}
                  onNext={tirarCarta}
                  ready={hydrated && totalCartas > 0}
                />
              </div>

              <ScoreColumn
                className="score-left relative z-10"
                label="nosotros"
                score={nosotros}
                target={puntosObjetivo}
                malas={cuadradosMalas}
                buenas={cuadradosBuenas}
                ready={hydrated}
                onAdd={() => sumarPunto("nosotros")}
                onRemove={() => restarPunto("nosotros")}
              />

              <ScoreColumn
                className="score-right relative z-10"
                label="ellos"
                score={ellos}
                target={puntosObjetivo}
                malas={cuadradosMalas}
                buenas={cuadradosBuenas}
                ready={hydrated}
                onAdd={() => sumarPunto("ellos")}
                onRemove={() => restarPunto("ellos")}
              />
            </div>
          </>
        )}
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {cartaActual
          ? `Carta ${numeroCarta} de ${totalCartas}: ${cartaActual}`
          : "Mazo listo para empezar."}
      </p>

      <SettingsModal
        open={settingsOpen}
        target={puntosObjetivo}
        onSelect={cambiarObjetivo}
        onClose={() => setSettingsOpen(false)}
      />

      <ResetConfirmModal
        open={resetOpen}
        onCancel={() => setResetOpen(false)}
        onConfirm={nuevaPartida}
      />

      <RulesModal
        open={rulesOpen}
        onClose={() => setRulesOpen(false)}
      />

      {ganador ? (
        <WinnerModal
          open={winnerOpen}
          winner={ganador}
          nosotros={nosotros}
          ellos={ellos}
          target={puntosObjetivo}
          onNewGame={nuevaPartida}
          onClose={cerrarGanador}
        />
      ) : null}
    </main>
  );
}
