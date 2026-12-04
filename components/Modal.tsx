"use client";

import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cx";
import { CloseIcon } from "./Icons";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  panelClassName?: string;
};

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  panelClassName,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const cerrarRef = useRef(onClose);

  useEffect(() => {
    cerrarRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const anterior = document.activeElement as HTMLElement | null;
    const temporizador = window.setTimeout(() => panelRef.current?.focus(), 20);

    const alPresionar = (evento: globalThis.KeyboardEvent) => {
      if (evento.key === "Escape") cerrarRef.current();
    };

    document.addEventListener("keydown", alPresionar);

    return () => {
      window.clearTimeout(temporizador);
      document.removeEventListener("keydown", alPresionar);
      anterior?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const atraparTab = (evento: KeyboardEvent<HTMLDivElement>) => {
    if (evento.key !== "Tab") return;

    const enfocables = panelRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );

    if (!enfocables || enfocables.length === 0) {
      evento.preventDefault();
      return;
    }

    const primero = enfocables[0];
    const ultimo = enfocables[enfocables.length - 1];

    if (document.activeElement === panelRef.current) {
      evento.preventDefault();
      (evento.shiftKey ? ultimo : primero).focus();
      return;
    }

    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Cerrar modal"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-felt-950/75 backdrop-blur-[3px]"
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        onKeyDown={atraparTab}
        className={cn(
          "modal-panel relative max-h-[calc(100dvh-1.5rem)] w-full max-w-[27rem] overflow-y-auto rounded-[1.6rem] border border-gold-400/30 bg-[linear-gradient(165deg,#153f2b_0%,#0d2d1e_100%)] text-ivory shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)] outline-none",
          panelClassName,
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-gold-400/10 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/70 to-transparent"
        />

        <div className="relative z-10 flex items-start justify-between gap-4 px-5 pt-5 md:px-7 md:pt-6">
          <div className="min-w-0">
            {eyebrow ? (
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.3em] text-gold-300/75 md:text-[0.58rem]">
                {eyebrow}
              </span>
            ) : null}
            <h2
              id={titleId}
              className="mt-1.5 text-balance font-display text-[1.55rem] font-bold leading-tight text-ivory md:text-[1.9rem]"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/10 bg-white/[0.03] text-ivory/60 transition hover:bg-white/[0.08] hover:text-ivory active:scale-95"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="relative z-10 px-5 pb-5 pt-4 md:px-7 md:pb-7">
          {children}
        </div>
      </div>
    </div>
  );
}
