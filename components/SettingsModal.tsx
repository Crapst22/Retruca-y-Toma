"use client";

import { cn } from "@/lib/cx";
import {
  cuadradosParaObjetivo,
  PUNTOS_OBJETIVO,
  type PuntosObjetivo,
} from "@/lib/game";
import { Modal } from "./Modal";

type SettingsModalProps = {
  open: boolean;
  target: PuntosObjetivo;
  onSelect: (objetivo: PuntosObjetivo) => void;
  onClose: () => void;
};

export function SettingsModal({
  open,
  target,
  onSelect,
  onClose,
}: SettingsModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Configuración"
      title="Puntos para ganar"
    >
      <p className="text-sm leading-relaxed text-ivory/60">
        Elegí la meta de la partida. La grilla de fósforos se acomoda sola.
      </p>

      <div
        className="mt-4 grid grid-cols-3 gap-2"
        role="group"
        aria-label="Puntos objetivo"
      >
        {PUNTOS_OBJETIVO.map((objetivo) => {
          const activo = objetivo === target;

          return (
            <button
              key={objetivo}
              type="button"
              onClick={() => onSelect(objetivo)}
              aria-pressed={activo}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-[1.1rem] border px-2 py-3 text-center transition active:scale-[0.98]",
                activo
                  ? "border-gold-300/80 bg-gold-400/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_30px_-18px_rgba(229,185,76,0.7)]"
                  : "border-ivory/10 bg-white/[0.025] hover:border-gold-300/35 hover:bg-white/[0.05]",
              )}
            >
              <span
                className={cn(
                  "font-display text-[2rem] font-bold leading-none md:text-[2.35rem]",
                  activo ? "text-gold-200" : "text-ivory/85",
                )}
              >
                {objetivo}
              </span>
              <span className="mt-1 font-mono text-[0.46rem] uppercase tracking-[0.24em] text-ivory/40">
                puntos
              </span>
              <span className="mt-2 text-[0.62rem] leading-tight text-ivory/55">
                {cuadradosParaObjetivo(objetivo)} cuadrados
              </span>

              {activo ? (
                <span
                  aria-hidden="true"
                  className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold-300 shadow-[0_0_10px_#e5b94c]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <p className="mt-4 rounded-xl border border-ivory/10 bg-black/15 px-3 py-2.5 text-[0.7rem] leading-relaxed text-ivory/45">
        Cambiar la meta no reinicia los tantos. Si un equipo ya llegó al nuevo
        límite, la partida se cierra al instante.
      </p>

      <button
        type="button"
        onClick={onClose}
        className="btn-gold mt-4 w-full"
      >
        Listo
      </button>
    </Modal>
  );
}
