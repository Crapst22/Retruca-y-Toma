"use client";

import Image from "next/image";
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
import { SplashScreen } from "./SplashScreen";
import { SunOfMay } from "./SunOfMay";
import { WinnerModal } from "./WinnerModal";

const RULES_HINT_KEY = "retruca-y-toma-rules-hint-seen";

export function TrucoBoard() {
  const {
    nosotros,
    ellos,
    puntosObjetivo,
    nombres,
    hydrated,
    cartaActual,
    numeroCarta,
    totalCartas,
    isShuffling,
    cuadradosMalas,
    ganador,
    sumarPunto,
    restarPunto,
    cambiarObjetivo,
    renombrarEquipo,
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
  const [showRulesHint, setShowRulesHint] = useState(false);

  useEffect(() => {
    setWinnerDismissed(false);
  }, [nosotros, ellos, puntosObjetivo]);

  useEffect(() => {
    if (!hydrated) return;

    try {
      if (!window.localStorage.getItem(RULES_HINT_KEY)) {
        setShowRulesHint(true);
      }
    } catch {
      // Si el navegador bloquea storage, no mostramos el aviso para no ser invasivos.
    }
  }, [hydrated]);

  const dismissRulesHint = () => {
    setShowRulesHint(false);
    try {
      window.localStorage.setItem(RULES_HINT_KEY, "1");
    } catch {
      // Persistencia opcional.
    }
  };

  const abrirReglas = () => {
    dismissRulesHint();
    setRulesOpen(true);
  };

  const cerrarReglas = () => {
    dismissRulesHint();
    setRulesOpen(false);
  };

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

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      >
        <SunOfMay
          sizes="(max-width: 768px) 120vw, 1024px"
          className="h-auto w-[clamp(30rem,110vw,72rem)] max-w-none opacity-[0.06]"
        />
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
              <h1 className="flex min-w-0 items-center">
                <Image
                  src="/logo%20horizontal.png"
                  alt="Retruca y Toma"
                  width={1584}
                  height={672}
                  priority
                  sizes="(max-width: 640px) 90px, (max-width: 768px) 104px, 130px"
                  className="h-9 w-auto shrink-0 object-contain drop-shadow-[0_5px_12px_rgba(0,0,0,0.55)] sm:h-10 md:h-12"
                />
              </h1>

              <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
                <button
                  type="button"
                  onClick={() => setManagerOpen(true)}
                  disabled={!hydrated}
                  aria-label="Gestionar mazos"
                  className="icon-btn"
                >
                  <PlusIcon className="h-[1.2rem] w-[1.2rem] md:h-[1.35rem] md:w-[1.35rem]" strokeWidth={2.2} />
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={abrirReglas}
                    disabled={!hydrated}
                    aria-label="CÃ³mo se juega"
                    aria-describedby={showRulesHint ? "rules-hint" : undefined}
                    className="icon-btn"
                  >
                    <HelpIcon className="h-[1.2rem] w-[1.2rem] md:h-[1.35rem] md:w-[1.35rem]" />
                  </button>

                  {showRulesHint ? (
                    <div
                      id="rules-hint"
                      role="status"
                      className="rules-hint absolute right-0 top-[calc(100%+0.7rem)] z-30 w-[12.5rem] rounded-[1rem] border border-gold-300/35 bg-[linear-gradient(165deg,#1a4b34_0%,#0d2d1e_100%)] p-3 text-left shadow-[0_18px_40px_-18px_rgba(0,0,0,0.95)]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -top-1.5 right-5 h-3 w-3 rotate-45 border-l border-t border-gold-300/35 bg-[#16412e]"
                      />
                      <p className="text-[0.72rem] font-semibold leading-snug text-ivory">
                        Â¿Primera vez por acÃ¡?
                      </p>
                      <p className="mt-1 text-[0.66rem] leading-relaxed text-ivory/72">
                        Si tenÃ©s dudas, tocÃ¡ acÃ¡ para ver las instrucciones.
                      </p>
                      <button
                        type="button"
                        onClick={dismissRulesHint}
                        className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-gold-200/80 transition hover:text-gold-100"
                      >
                        Entendido
                      </button>
                    </div>
                  ) : null}
                </div>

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
                  aria-label="ConfiguraciÃ³n"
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
                  ready={hydrated && totalCartas > 0 && !isShuffling}
                  isShuffling={isShuffling}
                />
              </div>

              <ScoreColumn
                className="score-left relative z-10"
                name={nombres.nosotros}
                score={nosotros}
                target={puntosObjetivo}
                malas={cuadradosMalas}
                buenas={cuadradosBuenas}
                ready={hydrated}
                onAdd={() => sumarPunto("nosotros")}
                onRemove={() => restarPunto("nosotros")}
                onRename={(nombre) => renombrarEquipo("nosotros", nombre)}
              />

              <ScoreColumn
                className="score-right relative z-10"
                name={nombres.ellos}
                score={ellos}
                target={puntosObjetivo}
                malas={cuadradosMalas}
                buenas={cuadradosBuenas}
                ready={hydrated}
                onAdd={() => sumarPunto("ellos")}
                onRemove={() => restarPunto("ellos")}
                onRename={(nombre) => renombrarEquipo("ellos", nombre)}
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
        onClose={cerrarReglas}
      />

      {ganador ? (
        <WinnerModal
          open={winnerOpen}
          winner={ganador}
          nosotros={nosotros}
          ellos={ellos}
          nombreNosotros={nombres.nosotros}
          nombreEllos={nombres.ellos}
          target={puntosObjetivo}
          onNewGame={nuevaPartida}
          onClose={cerrarGanador}
        />
      ) : null}

      <SplashScreen ready={hydrated} />
    </main>
  );
}

