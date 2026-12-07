"use client";

import type { ReactNode } from "react";

import { GearIcon, PlusIcon, ResetIcon } from "./Icons";
import { Modal } from "./Modal";

type RulesModalProps = {
  open: boolean;
  onClose: () => void;
};

function IconBadge({ children, label }: { children: ReactNode; label: string }) {
  return (
    <span
      className="mx-0.5 inline-flex translate-y-[1px] items-center justify-center rounded-full border border-gold-300/45 text-gold-200 align-middle shadow-[inset_0_1px_1px_rgba(255,228,184,0.18),inset_0_-2px_4px_rgba(0,0,0,0.55),0_3px_6px_-3px_rgba(0,0,0,0.7)]"
      style={{
        height: "1.6rem",
        width: "1.6rem",
        backgroundImage:
          "linear-gradient(145deg, rgba(98,65,40,0.98), rgba(58,34,20,0.98) 48%, rgba(28,15,8,0.98))",
      }}
      role="img"
      aria-label={label}
    >
      {children}
    </span>
  );
}

export function RulesModal({ open, onClose }: RulesModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Instrucciones"
      title="Cómo se juega"
    >
      <div className="space-y-3 text-[0.92rem] leading-[1.75] text-ivory/75">
        <p>
          Este truco es algo especial: no cambian sus reglas, pero pueden
          condicionar la partida.
        </p>

        <p>
          Mientras se mezcla, antes de comenzar la mano, se toca el mazo
          especial y se lee en voz alta la regla. Esta se debe cumplir o habrá
          una prenda; estas suelen incluir tomar algún tipo de bebida, pero no
          se limita solo a esto, sino que también{" "}
          <span className="text-ivory">
            podés crear o editar tus propios mazos
          </span>{" "}
          agregando las condiciones y prendas que quieras.
        </p>

        <p>
          Para esto, tocá el botón{" "}
          <IconBadge label="Gestionar mazos">
            <PlusIcon className="h-3.5 w-3.5" strokeWidth={2.4} />
          </IconBadge>{" "}
          que está arriba a la derecha junto a estas indicaciones: ahí vas a
          poder guardar tus nuevos mazos o modificar el mazo base.
        </p>

        <p>
          El límite de cartas por mazo es de 60; podés agregar, editar o borrar
          cualquier carta del mazo.
        </p>

        <p>
          Recordá que podés usar el botón{" "}
          <IconBadge label="Reiniciar partida">
            <ResetIcon className="h-3.5 w-3.5" />
          </IconBadge>{" "}
          para reiniciar la puntuación y el botón{" "}
          <IconBadge label="Configuración">
            <GearIcon className="h-3.5 w-3.5" />
          </IconBadge>{" "}
          para elegir a cuántos puntos se juega la partida.
        </p>

        <div className="rounded-xl border border-gold-300/30 bg-black/15 p-3.5">
          <p className="font-display text-[0.98rem] font-semibold leading-snug text-ivory">
            Regla opcional para entonar el ambiente
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-gold-300/70">
            <li>Cada 5 manos de truco, todos deben tomar un trago.</li>
            <li>
              El equipo que llega primero a buenas puede repartir 6 tragos.
            </li>
            <li>Si se gana 30 a 0, todo el equipo perdedor toma.</li>
          </ul>
        </div>

        <p>¡Ideá tus mejores prendas y disfrutá del juego!</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="btn-gold mt-5 w-full"
      >
        Entendido
      </button>
    </Modal>
  );
}
