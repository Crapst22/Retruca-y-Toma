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

      <div className="table-decor" aria-hidden="true">
        <svg
          viewBox="0 0 100 100"
          className="table-decor__mate"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <radialGradient id="tdMateGourd" cx="40%" cy="34%" r="72%">
              <stop offset="0%" stopColor="#9a6a3e" />
              <stop offset="55%" stopColor="#6f4324" />
              <stop offset="100%" stopColor="#3a2011" />
            </radialGradient>
            <radialGradient id="tdMateYerba" cx="45%" cy="40%" r="66%">
              <stop offset="0%" stopColor="#8fbb5b" />
              <stop offset="62%" stopColor="#527f2d" />
              <stop offset="100%" stopColor="#2e4c19" />
            </radialGradient>
            <linearGradient id="tdMateBombilla" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f7f9fb" />
              <stop offset="45%" stopColor="#c2c9d1" />
              <stop offset="52%" stopColor="#eef1f4" />
              <stop offset="100%" stopColor="#7e8791" />
            </linearGradient>
            <radialGradient id="tdMateInner" cx="50%" cy="52%" r="58%">
              <stop offset="62%" stopColor="rgba(0,0,0,0)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.5)" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="47" fill="#20120a" opacity="0.35" />
          <circle cx="50" cy="49" r="46" fill="url(#tdMateGourd)" />
          <circle cx="50" cy="49" r="45" fill="none" stroke="#4a2a15" strokeWidth="2" />
          <circle cx="50" cy="49" r="39" fill="url(#tdMateYerba)" />
          <circle cx="50" cy="49" r="39" fill="none" stroke="#241309" strokeWidth="3" opacity="0.5" />
          <g fill="#213c12" opacity="0.5">
            <circle cx="40" cy="43" r="1.7" />
            <circle cx="58" cy="40" r="1.4" />
            <circle cx="46" cy="55" r="1.8" />
            <circle cx="62" cy="53" r="1.5" />
            <circle cx="38" cy="52" r="1.3" />
            <circle cx="52" cy="60" r="1.6" />
            <circle cx="44" cy="37" r="1.2" />
            <circle cx="66" cy="46" r="1.3" />
          </g>
          <g fill="#a7cc74" opacity="0.55">
            <circle cx="49" cy="45" r="1.1" />
            <circle cx="55" cy="57" r="1.0" />
            <circle cx="42" cy="49" r="0.9" />
            <circle cx="60" cy="49" r="1.0" />
            <circle cx="47" cy="62" r="0.9" />
          </g>
          <circle cx="50" cy="49" r="39" fill="url(#tdMateInner)" />
          <g transform="rotate(-32 50 49)">
            <rect x="47.6" y="-18" width="4.8" height="70" rx="2.4" fill="url(#tdMateBombilla)" stroke="#6d757e" strokeWidth="0.6" />
            <ellipse cx="50" cy="-16" rx="3.4" ry="2" fill="#e8ebef" stroke="#6d757e" strokeWidth="0.5" />
            <circle cx="50" cy="46" r="4" fill="#c7ced6" stroke="#6d757e" strokeWidth="0.7" />
            <circle cx="49" cy="45" r="1.4" fill="#eef1f4" />
          </g>
        </svg>

        <svg
          viewBox="0 0 120 175"
          className="table-decor__yerba-set"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="tdBagPaper" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f3f4ec" />
              <stop offset="55%" stopColor="#e2e6d7" />
              <stop offset="100%" stopColor="#c4cab4" />
            </linearGradient>
            <linearGradient id="tdBagGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#368a58" />
              <stop offset="100%" stopColor="#124a2b" />
            </linearGradient>
            <linearGradient id="tdSteel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbfcfd" />
              <stop offset="42%" stopColor="#c6cdd5" />
              <stop offset="56%" stopColor="#eef1f4" />
              <stop offset="100%" stopColor="#818a94" />
            </linearGradient>
            <radialGradient id="tdLid" cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#5b626c" />
              <stop offset="100%" stopColor="#22272d" />
            </radialGradient>
          </defs>

          <g>
            <ellipse cx="63" cy="50" rx="41" ry="39" fill="rgba(0,0,0,0.32)" />
            <circle cx="60" cy="44" r="40" fill="url(#tdSteel)" stroke="#5a626c" strokeWidth="1.5" />
            <path d="M26 34 A40 40 0 0 1 40 13" stroke="#ffffff" strokeWidth="4.5" fill="none" opacity="0.65" strokeLinecap="round" />
            <circle cx="60" cy="44" r="30" fill="url(#tdLid)" stroke="#0e1318" strokeWidth="2.5" />
            <circle cx="60" cy="44" r="14" fill="#454c55" stroke="#717a84" strokeWidth="1.6" />
            <circle cx="55.5" cy="39" r="3.4" fill="#8a939d" opacity="0.9" />
            <rect x="85" y="37" width="13" height="9" rx="4.5" fill="#3a4048" stroke="#0e1318" strokeWidth="1.6" />
          </g>

          <g>
            <rect x="22" y="101" width="82" height="68" rx="10" fill="rgba(0,0,0,0.3)" />
            <rect x="18" y="96" width="82" height="68" rx="10" fill="url(#tdBagPaper)" stroke="#8f9680" strokeWidth="1.6" />
            <rect x="18" y="96" width="82" height="13" rx="6.5" fill="#cfd3c0" />
            <line x1="22" y1="103" x2="96" y2="103" stroke="#a6ab95" strokeWidth="1.4" />
            <rect x="26" y="117" width="66" height="38" rx="5" fill="url(#tdBagGreen)" stroke="#0e3a22" strokeWidth="1.6" />
            <rect x="26" y="117" width="66" height="8" rx="4" fill="#e9c43c" />
            <text x="59" y="144" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="Arial, sans-serif" fill="#ffffff">YERBA</text>
            <text x="59" y="153" textAnchor="middle" fontSize="6.5" fontWeight="600" fontFamily="Arial, sans-serif" fill="#bfe3c9">MATE · 1 kg</text>
          </g>
        </svg>

        <Image
          src="/Cartas%202.png"
          alt=""
          width={1248}
          height={831}
          sizes="(max-width: 1023px) 110px, 140px"
          className="table-decor__cartas2"
        />
      </div>

      <Image
        src="/cartas.png"
        alt=""
        aria-hidden="true"
        width={2496}
        height={1664}
        sizes="(max-width: 640px) 92px, 145px"
        className="table-decor__cartas"
      />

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
                    aria-label="Cómo se juega"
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
                        ¿Primera vez por acá?
                      </p>
                      <p className="mt-1 text-[0.66rem] leading-relaxed text-ivory/72">
                        Si tenés dudas, tocá acá para ver las instrucciones.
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

