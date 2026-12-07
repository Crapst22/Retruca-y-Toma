"use client";

import { cn } from "@/lib/cx";
import { Copa } from "./Suits";
import { Modal } from "./Modal";

type Ganador = "nosotros" | "ellos" | "empate";

type WinnerModalProps = {
  open: boolean;
  winner: Ganador;
  nosotros: number;
  ellos: number;
  nombreNosotros: string;
  nombreEllos: string;
  target: number;
  onNewGame: () => void;
  onClose: () => void;
};

function Marcador({
  label,
  score,
  destaca,
}: {
  label: string;
  score: number;
  destaca: boolean;
}) {
  return (
    <div
      className={cn(
        "flex-1 rounded-2xl border px-3 py-3 text-center",
        destaca
          ? "border-gold-300/45 bg-gold-400/10"
          : "border-ivory/10 bg-black/15",
      )}
    >
      <span className="font-sans text-[0.58rem] lowercase tracking-[0.22em] text-ivory/55">
        {label}
      </span>
      <span className="mt-1 block font-display text-[2.2rem] font-bold leading-none text-ivory">
        {score}
      </span>
    </div>
  );
}

export function WinnerModal({
  open,
  winner,
  nosotros,
  ellos,
  nombreNosotros,
  nombreEllos,
  target,
  onNewGame,
  onClose,
}: WinnerModalProps) {
  const titulo =
    winner === "empate"
      ? "Empate en la mesa"
      : winner === "nosotros"
        ? `¡Ganó ${nombreNosotros}!`
        : `¡Ganó ${nombreEllos}!`;

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={`Partida a ${target}`}
      title={titulo}
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative flex h-[4.6rem] w-[4.6rem] items-center justify-center rounded-full border border-gold-300/30 bg-[radial-gradient(circle_at_35%_25%,rgba(229,185,76,0.28),rgba(229,185,76,0.04))] shadow-[0_18px_40px_-24px_rgba(229,185,76,0.55)]">
          {winner === "empate" ? (
            <span className="flex items-center">
              <Copa className="h-8 w-8 text-gold-200" />
              <Copa className="-ml-2 h-8 w-8 text-gold-300/70" />
            </span>
          ) : (
            <Copa className="h-9 w-9 text-gold-200" />
          )}
          <span className="absolute inset-[3px] rounded-full border border-gold-200/15" />
        </div>

        <p className="mt-4 max-w-[19rem] text-sm leading-relaxed text-ivory/60">
          {winner === "empate"
            ? "Nadie se escapa de la ronda. A brindar y mezclar de nuevo."
            : "Se cerró la partida. El mazo se mezcla de nuevo para la revancha."}
        </p>

        <div className="mt-5 flex w-full items-stretch gap-2.5">
          <Marcador
            label={nombreNosotros}
            score={nosotros}
            destaca={winner === "nosotros" || winner === "empate"}
          />
          <span className="self-center font-display text-lg text-gold-300/45">
            –
          </span>
          <Marcador
            label={nombreEllos}
            score={ellos}
            destaca={winner === "ellos" || winner === "empate"}
          />
        </div>

        <div className="mt-6 grid w-full gap-2">
          <button type="button" onClick={onNewGame} className="btn-gold w-full">
            Nueva partida
          </button>
          <button type="button" onClick={onClose} className="btn-ghost w-full">
            Cerrar
          </button>
        </div>
      </div>
    </Modal>
  );
}
