"use client";

import { useEffect, useState, type FormEvent } from "react";

import { cn } from "@/lib/cx";
import {
  MAZO_BASE_ID,
  MAX_CARTAS_POR_MAZO,
  codificarMazo,
  decodificarMazo,
  mazoBaseModificado,
  type Mazo,
} from "@/lib/decks";
import {
  ArrowLeftIcon,
  EditIcon,
  PlusIcon,
  TrashIcon,
} from "./Icons";
import { Modal } from "./Modal";

type DeckManagerProps = {
  mazos: Mazo[];
  mazoActivoId: string;
  onBack: () => void;
  onCreate: (nombre: string, cartas: string[]) => string;
  onRename: (id: string, nombre: string) => void;
  onDelete: (id: string) => void;
  onAddCard: (id: string, texto: string) => boolean;
  onEditCard: (id: string, indice: number, texto: string) => boolean;
  onRemoveCard: (id: string, indice: number) => void;
  onRestoreBase: () => void;
  onPlay: (id: string) => void;
};

type CardRowProps = {
  carta: string;
  indice: number;
  onSave: (indice: number, texto: string) => boolean;
  onRemove: (indice: number) => void;
};

function CardRow({ carta, indice, onSave, onRemove }: CardRowProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(carta);

  const guardar = () => {
    if (onSave(indice, draft)) {
      setEditing(false);
    }
  };

  const cancelar = () => {
    setDraft(carta);
    setEditing(false);
  };

  return (
    <li className="rounded-xl border border-gold-500/45 bg-[linear-gradient(155deg,#fbf8ef_0%,#f5f0e2_55%,#ece2cd_100%)] px-3 py-2.5 text-ink shadow-[0_10px_20px_-16px_rgba(0,0,0,0.95)]">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-600/40 bg-white/45 font-mono text-[0.58rem] font-semibold text-gold-600">
          {indice + 1}
        </span>

        {editing ? (
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <textarea
              value={draft}
              onChange={(evento) => setDraft(evento.target.value)}
              rows={2}
              className="w-full resize-none rounded-lg border border-ink/15 bg-white/60 px-2.5 py-1.5 text-[0.82rem] leading-snug text-ink outline-none focus:border-gold-600/60"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={cancelar}
                className="rounded-lg border border-ink/15 px-2.5 py-1 text-[0.68rem] font-semibold text-ink/65 transition hover:bg-ink/5"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={guardar}
                disabled={!draft.trim()}
                className="rounded-lg border border-gold-600/60 bg-gold-300 px-2.5 py-1 text-[0.68rem] font-bold text-[#2a1c07] transition hover:brightness-105 disabled:opacity-50"
              >
                Guardar
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="min-w-0 flex-1 text-[0.82rem] leading-snug text-ink/90">
              {carta}
            </p>
            <div className="flex shrink-0 gap-1">
              <button
                type="button"
                onClick={() => {
                  setDraft(carta);
                  setEditing(true);
                }}
                aria-label={`Editar carta ${indice + 1}`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 text-ink/55 transition hover:border-gold-600/50 hover:bg-white/50 hover:text-ink"
              >
                <EditIcon className="h-[0.9rem] w-[0.9rem]" />
              </button>
              <button
                type="button"
                onClick={() => onRemove(indice)}
                aria-label={`Borrar carta ${indice + 1}`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 text-ink/55 transition hover:border-red-700/40 hover:bg-red-500/10 hover:text-red-800"
              >
                <TrashIcon className="h-[0.9rem] w-[0.9rem]" />
              </button>
            </div>
          </>
        )}
      </div>
    </li>
  );
}

export function DeckManager({
  mazos,
  mazoActivoId,
  onBack,
  onCreate,
  onRename,
  onDelete,
  onAddCard,
  onEditCard,
  onRemoveCard,
  onRestoreBase,
  onPlay,
}: DeckManagerProps) {
  const [selectedId, setSelectedId] = useState(mazoActivoId);
  const [nuevaCarta, setNuevaCarta] = useState("");
  const [renombrando, setRenombrando] = useState(false);
  const [nombreDraft, setNombreDraft] = useState("");
  const [nuevoOpen, setNuevoOpen] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoModo, setNuevoModo] = useState<"vacio" | "duplicar">("vacio");
  const [borrarOpen, setBorrarOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [importCodigo, setImportCodigo] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const [copiado, setCopiado] = useState(false);

  const selected =
    mazos.find((mazo) => mazo.id === selectedId) ??
    mazos.find((mazo) => mazo.id === mazoActivoId) ??
    mazos[0];

  useEffect(() => {
    if (!mazos.some((mazo) => mazo.id === selectedId)) {
      setSelectedId(mazos[0].id);
    }
  }, [mazos, selectedId]);

  useEffect(() => {
    setRenombrando(false);
    setNuevaCarta("");
  }, [selectedId]);

  const enJuego = selected.id === mazoActivoId;
  const enLimite = selected.cartas.length >= MAX_CARTAS_POR_MAZO;
  const puedeAgregar = !enLimite && nuevaCarta.trim().length > 0;
  const esBase = selected.id === MAZO_BASE_ID || selected.esOriginal === true;

  const handleAdd = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    if (onAddCard(selected.id, nuevaCarta)) {
      setNuevaCarta("");
    }
  };

  const abrirNuevo = () => {
    setNuevoNombre("");
    setNuevoModo("vacio");
    setNuevoOpen(true);
  };

  const crearNuevo = () => {
    const nombre = nuevoNombre.trim();
    if (!nombre) return;

    const cartas =
      nuevoModo === "duplicar" ? [...selected.cartas] : [];
    const id = onCreate(nombre, cartas);
    setSelectedId(id);
    setNuevoOpen(false);
  };

  const comenzarRenombrado = () => {
    setNombreDraft(selected.nombre);
    setRenombrando(true);
  };

  const guardarNombre = () => {
    const nombre = nombreDraft.trim();
    if (!nombre) return;
    onRename(selected.id, nombre);
    setRenombrando(false);
  };

  const jugar = () => {
    onPlay(selected.id);
    onBack();
  };

  const confirmarBorrado = () => {
    onDelete(selected.id);
    setBorrarOpen(false);
  };

  const codigoExport = codificarMazo(selected);
  const textoExport = `Mazo Retruca y Toma: ${selected.nombre}\n${codigoExport}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(textoExport)}`;

  const copiarExport = async () => {
    try {
      await navigator.clipboard.writeText(textoExport);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = textoExport;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 1800);
    }
  };

  const importar = () => {
    const res = decodificarMazo(importCodigo);
    if (!res) {
      setImportError("Código inválido. Asegurate de copiarlo completo.");
      return;
    }
    const id = onCreate(res.nombre, res.cartas);
    setSelectedId(id);
    setImportCodigo("");
    setImportError(null);
    setImportOpen(false);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-[max(0.55rem,env(safe-area-inset-top))] sm:px-5 md:px-6 md:pb-6 md:pt-5">
      <div className="flex shrink-0 items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="btn-ghost gap-2 px-3.5"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Volver a la mesa
        </button>
        <span className="hidden font-mono text-[0.56rem] uppercase tracking-[0.3em] text-gold-300/70 sm:inline">
          Gestor de mazos
        </span>
      </div>

      <div className="mt-3 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto md:overflow-hidden">
        <section className="shrink-0 rounded-[1.2rem] border border-gold-400/25 bg-[linear-gradient(160deg,rgba(21,63,43,0.94),rgba(10,37,24,0.96))] p-3 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.95)]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[1.05rem] font-bold text-ivory md:text-[1.2rem]">
              Tus mazos
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => { setImportError(null); setImportCodigo(""); setImportOpen(true); }}
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-black/15 px-3 py-1.5 text-[0.7rem] font-semibold text-ivory/75 transition hover:border-gold-300/35 hover:text-ivory active:scale-95"
              >
                Importar
              </button>
              <button
                type="button"
                onClick={abrirNuevo}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-300/45 bg-gold-400/10 px-3 py-1.5 text-[0.7rem] font-bold text-gold-100 transition hover:bg-gold-400/20 active:scale-95"
              >
                <PlusIcon className="h-3.5 w-3.5" strokeWidth={2.4} />
                Nuevo mazo
              </button>
            </div>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {mazos.map((mazo) => {
              const activo = mazo.id === selected.id;
              const enJuegoChip = mazo.id === mazoActivoId;

              return (
                <button
                  key={mazo.id}
                  type="button"
                  onClick={() => setSelectedId(mazo.id)}
                  aria-pressed={activo}
                  className={cn(
                    "flex min-w-[7.5rem] max-w-[12rem] shrink-0 flex-col items-start gap-1 rounded-xl border px-3 py-2 text-left transition active:scale-[0.98]",
                    activo
                      ? "border-gold-300/75 bg-gold-400/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      : "border-ivory/10 bg-black/20 hover:border-gold-300/35 hover:bg-black/30",
                  )}
                >
                  <span className="w-full truncate font-display text-[0.84rem] font-semibold text-ivory">
                    {mazo.nombre}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {enJuegoChip ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold-300/15 px-1.5 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-gold-200">
                        <span className="h-1 w-1 rounded-full bg-gold-300 shadow-[0_0_6px_#e5b94c]" />
                        En juego
                      </span>
                    ) : (
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ivory/40">
                        {mazo.cartas.length} cartas
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="grid min-h-0 flex-1 gap-3 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <section className="flex flex-col gap-3 rounded-[1.2rem] border border-gold-400/25 bg-[linear-gradient(160deg,rgba(21,63,43,0.94),rgba(10,37,24,0.96))] p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-display text-[1.15rem] font-bold text-ivory">
                    {selected.nombre}
                  </h3>
                  {enJuego ? (
                    <span className="shrink-0 rounded-full border border-gold-300/40 bg-gold-400/12 px-2 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-gold-200">
                      En juego
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-[0.68rem] text-ivory/45">
                  {esBase ? "Mazo original de la casa" : "Mazo personalizado"}
                </p>
              </div>

              {!esBase && !renombrando ? (
                <button
                  type="button"
                  onClick={comenzarRenombrado}
                  className="shrink-0 rounded-full border border-ivory/12 px-2.5 py-1 text-[0.66rem] font-semibold text-ivory/65 transition hover:border-gold-300/40 hover:text-ivory"
                >
                  Renombrar
                </button>
              ) : null}
            </div>

            {renombrando ? (
              <div className="flex gap-2">
                <input
                  value={nombreDraft}
                  onChange={(evento) => setNombreDraft(evento.target.value)}
                  onKeyDown={(evento) => {
                    if (evento.key === "Enter") guardarNombre();
                    if (evento.key === "Escape") setRenombrando(false);
                  }}
                  maxLength={48}
                  autoFocus
                  className="min-w-0 flex-1 rounded-lg border border-ivory/15 bg-black/25 px-2.5 py-1.5 text-sm text-ivory outline-none focus:border-gold-300/60"
                />
                <button
                  type="button"
                  onClick={guardarNombre}
                  disabled={!nombreDraft.trim()}
                  className="rounded-lg border border-gold-300/60 bg-gold-400/15 px-2.5 py-1.5 text-[0.68rem] font-bold text-gold-100 transition hover:bg-gold-400/25 disabled:opacity-50"
                >
                  Guardar
                </button>
                <button
                  type="button"
                  onClick={() => setRenombrando(false)}
                  className="rounded-lg border border-ivory/12 px-2.5 py-1.5 text-[0.68rem] font-semibold text-ivory/60 transition hover:text-ivory"
                >
                  Cancelar
                </button>
              </div>
            ) : null}

            <div className="rounded-xl border border-ivory/10 bg-black/20 px-3 py-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.22em] text-ivory/45">
                  Capacidad
                </span>
                <span className="font-display text-[1.05rem] font-bold text-gold-200">
                  {selected.cartas.length}
                  <span className="ml-1 font-sans text-[0.66rem] font-medium text-ivory/50">
                    / {MAX_CARTAS_POR_MAZO} cartas
                  </span>
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-black/45">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-200 transition-[width] duration-300"
                  style={{
                    width: `${(selected.cartas.length / MAX_CARTAS_POR_MAZO) * 100}%`,
                  }}
                />
              </div>
            </div>

            <form onSubmit={handleAdd} className="flex flex-col gap-2">
              <label
                htmlFor="nueva-carta"
                className="font-mono text-[0.52rem] uppercase tracking-[0.22em] text-ivory/45"
              >
                Agregar carta
              </label>
              <div className="flex gap-2">
                <input
                  id="nueva-carta"
                  value={nuevaCarta}
                  onChange={(evento) => setNuevaCarta(evento.target.value)}
                  disabled={enLimite}
                  maxLength={280}
                  placeholder="Ej: El que juega un Rey, toma."
                  className="min-w-0 flex-1 rounded-xl border border-ivory/12 bg-black/25 px-3 py-2 text-[0.82rem] text-ivory outline-none placeholder:text-ivory/30 focus:border-gold-300/60 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!puedeAgregar}
                  className="btn-gold shrink-0 px-3.5 text-[0.72rem]"
                >
                  + Agregar
                </button>
              </div>
            </form>

            {enLimite ? (
              <p className="rounded-xl border border-gold-300/35 bg-gold-400/10 px-3 py-2 text-[0.72rem] leading-relaxed text-gold-100">
                Alcanzaste el límite máximo de 60 cartas por mazo.
              </p>
            ) : null}

            {esBase && mazoBaseModificado(selected) ? (
              <button
                type="button"
                onClick={onRestoreBase}
                className="self-start font-mono text-[0.55rem] uppercase tracking-[0.16em] text-ivory/45 underline decoration-ivory/20 underline-offset-4 transition hover:text-gold-200"
              >
                Restaurar mazo base
              </button>
            ) : null}

            <div className="rounded-xl border border-ivory/10 bg-black/20 px-3 py-2.5">
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.22em] text-ivory/45">
                Compartir mazo
              </p>
              <p className="mt-1 text-[0.68rem] leading-relaxed text-ivory/50">
                Copiá el código o mandalo por WhatsApp. La otra persona lo pega en “Importar”.
              </p>
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={copiarExport} className="btn-ghost flex-1 px-2 text-[0.7rem]">
                  {copiado ? "Copiado" : "Copiar código"}
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex-1 px-2 text-[0.7rem]"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={jugar}
                className="btn-gold w-full"
              >
                Jugar con este mazo
              </button>

              {!esBase ? (
                <button
                  type="button"
                  onClick={() => setBorrarOpen(true)}
                  className="self-center font-mono text-[0.55rem] uppercase tracking-[0.16em] text-ivory/40 transition hover:text-red-300"
                >
                  Eliminar mazo
                </button>
              ) : null}
            </div>
          </section>

          <section className="flex min-h-[18rem] flex-col rounded-[1.2rem] border border-gold-400/25 bg-[linear-gradient(160deg,rgba(21,63,43,0.94),rgba(10,37,24,0.96))] p-3 md:min-h-0">
            <div className="flex shrink-0 items-center justify-between gap-2">
              <h3 className="font-display text-[0.98rem] font-semibold text-ivory">
                Cartas del mazo
              </h3>
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-ivory/40">
                {selected.cartas.length} / {MAX_CARTAS_POR_MAZO}
              </span>
            </div>

            <div className="mt-2 max-h-[46dvh] min-h-0 flex-1 overflow-y-auto pr-1 md:max-h-none">
              {selected.cartas.length === 0 ? (
                <p className="rounded-xl border border-dashed border-ivory/15 bg-black/15 px-3 py-6 text-center text-[0.78rem] leading-relaxed text-ivory/45">
                  Este mazo está vacío. Agregá tu primera carta para empezar.
                </p>
              ) : (
                <ol className="space-y-2">
                  {selected.cartas.map((carta, indice) => (
                    <CardRow
                      key={`${selected.id}-${indice}-${carta}`}
                      carta={carta}
                      indice={indice}
                      onSave={(posicion, texto) =>
                        onEditCard(selected.id, posicion, texto)
                      }
                      onRemove={(posicion) =>
                        onRemoveCard(selected.id, posicion)
                      }
                    />
                  ))}
                </ol>
              )}
            </div>
          </section>
        </div>
      </div>

      <Modal
        open={nuevoOpen}
        onClose={() => setNuevoOpen(false)}
        eyebrow="Mazos"
        title="Nuevo mazo"
      >
        <label
          htmlFor="nombre-mazo"
          className="font-mono text-[0.54rem] uppercase tracking-[0.22em] text-ivory/50"
        >
          Nombre del mazo
        </label>
        <input
          id="nombre-mazo"
          value={nuevoNombre}
          onChange={(evento) => setNuevoNombre(evento.target.value)}
          onKeyDown={(evento) => {
            if (evento.key === "Enter") crearNuevo();
          }}
          maxLength={48}
          placeholder="Ej: Previa del viernes"
          className="mt-1.5 w-full rounded-xl border border-ivory/12 bg-black/25 px-3 py-2.5 text-sm text-ivory outline-none placeholder:text-ivory/30 focus:border-gold-300/60"
        />

        <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Contenido inicial">
          <button
            type="button"
            onClick={() => setNuevoModo("vacio")}
            aria-pressed={nuevoModo === "vacio"}
            className={cn(
              "rounded-xl border px-2 py-2.5 text-[0.72rem] font-semibold transition",
              nuevoModo === "vacio"
                ? "border-gold-300/70 bg-gold-400/12 text-gold-100"
                : "border-ivory/12 bg-black/15 text-ivory/60 hover:border-gold-300/30",
            )}
          >
            Empezar vacío
          </button>
          <button
            type="button"
            onClick={() => setNuevoModo("duplicar")}
            aria-pressed={nuevoModo === "duplicar"}
            className={cn(
              "rounded-xl border px-2 py-2.5 text-[0.72rem] font-semibold leading-tight transition",
              nuevoModo === "duplicar"
                ? "border-gold-300/70 bg-gold-400/12 text-gold-100"
                : "border-ivory/12 bg-black/15 text-ivory/60 hover:border-gold-300/30",
            )}
          >
            Duplicar «{selected.nombre}»
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setNuevoOpen(false)}
            className="btn-ghost w-full"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={crearNuevo}
            disabled={!nuevoNombre.trim()}
            className="btn-gold w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            Crear mazo
          </button>
        </div>
      </Modal>

      <Modal
        open={borrarOpen}
        onClose={() => setBorrarOpen(false)}
        eyebrow="Mazos"
        title="¿Eliminar mazo?"
      >
        <p className="text-sm leading-relaxed text-ivory/65">
          Vas a eliminar “<span className="text-ivory">{selected.nombre}</span>”.
          Esta acción no se puede deshacer.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setBorrarOpen(false)}
            className="btn-ghost w-full"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={confirmarBorrado}
            className="btn-gold w-full"
          >
            Sí, eliminar
          </button>
        </div>
      </Modal>

      <Modal
        open={importOpen}
        onClose={() => { setImportOpen(false); setImportError(null); }}
        eyebrow="Mazos"
        title="Importar mazo"
      >
        <p className="text-sm leading-relaxed text-ivory/65">
          Pegá el código que te compartieron por WhatsApp.
        </p>
        <textarea
          value={importCodigo}
          onChange={(e) => { setImportCodigo(e.target.value); setImportError(null); }}
          rows={5}
          placeholder="Pegá acá el código del mazo..."
          className="mt-3 w-full resize-none rounded-xl border border-ivory/12 bg-black/25 px-3 py-2.5 text-[0.78rem] leading-relaxed text-ivory outline-none placeholder:text-ivory/30 focus:border-gold-300/60"
        />
        {importError ? (
          <p className="mt-2 text-[0.72rem] text-red-200/90">{importError}</p>
        ) : null}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button type="button" onClick={() => setImportOpen(false)} className="btn-ghost w-full">
            Cancelar
          </button>
          <button
            type="button"
            onClick={importar}
            disabled={!importCodigo.trim()}
            className="btn-gold w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            Importar
          </button>
        </div>
      </Modal>
    </div>
  );
}
