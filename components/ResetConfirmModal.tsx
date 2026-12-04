"use client";

import { ResetIcon } from "./Icons";
import { Modal } from "./Modal";

type ResetConfirmModalProps = {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ResetConfirmModal({
  open,
  onCancel,
  onConfirm,
}: ResetConfirmModalProps) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      eyebrow="Manos nuevas"
      title="¿Reiniciar la partida?"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-ivory/10 bg-black/15 px-3.5 py-3">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-300/25 bg-gold-400/10 text-gold-200">
          <ResetIcon className="h-5 w-5" />
        </span>
        <p className="text-sm leading-relaxed text-ivory/60">
          Los tantos de <span className="text-ivory/85">nosotros</span> y{" "}
          <span className="text-ivory/85">ellos</span> vuelven a cero. El mazo de
          40 cartas se mezcla otra vez.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <button type="button" onClick={onCancel} className="btn-ghost w-full">
          Cancelar
        </button>
        <button type="button" onClick={onConfirm} className="btn-gold w-full">
          Sí, reiniciar
        </button>
      </div>
    </Modal>
  );
}
