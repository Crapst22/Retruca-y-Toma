"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/cx";
import { MAX_NOMBRE_EQUIPO, fosforosEncendidos } from "@/lib/game";
import { MatchstickSquare } from "./MatchstickSquare";
import { MinusIcon, PlusIcon } from "./Icons";

type ScoreColumnProps = {
  name: string;
  score: number;
  target: number;
  malas: number;
  buenas: number;
  ready: boolean;
  onAdd: () => void;
  onRemove: () => void;
  onRename: (nombre: string) => void;
  className?: string;
};

type MatchGroupProps = {
  label: string;
  count: number;
  start: number;
  score: number;
};

function MatchGroup({ label, count, start, score }: MatchGroupProps) {
  if (count <= 0) return null;

  return (
    <div
      className="flex min-h-0 w-full flex-col items-center"
      style={{ flexGrow: count, flexShrink: 1, flexBasis: 0 }}
    >
      <span className="mb-0.5 shrink-0 font-display text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-cream/75 md:text-[0.72rem]">
        {label}
      </span>
      <div className="flex min-h-0 w-full flex-1 flex-col items-center gap-[2px] md:gap-1">
        {Array.from({ length: count }, (_, indice) => (
          <div
            key={indice}
            className="flex min-h-0 w-full flex-1 items-center justify-center"
          >
            <div className="h-full max-w-full aspect-square">
              <MatchstickSquare
                lit={fosforosEncendidos(score, start + indice)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScoreColumn({
  name,
  score,
  target,
  malas,
  buenas,
  ready,
  onAdd,
  onRemove,
  onRename,
  className,
}: ScoreColumnProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const puedeRestar = ready && score > 0;
  const puedeSumar = ready && score < target;

  useEffect(() => {
    if (!editing) setDraft(name);
  }, [name, editing]);

  const commit = () => {
    const limpio = draft.trim();
    if (limpio) onRename(limpio);
    setEditing(false);
  };

  return (
    <section
      aria-label={`Tanteador de ${name}`}
      title={puedeSumar ? `Tocá este lado para sumar un punto a ${name}` : undefined}
      onClick={() => {
        if (puedeSumar) onAdd();
      }}
      className={cn(
        "flex min-h-0 min-w-0 flex-col px-1.5 pb-1 pt-2 md:px-3 md:pb-2 md:pt-3",
        puedeSumar && "cursor-pointer",
        className,
      )}
    >
      <div className="flex shrink-0 flex-col items-center">
        {editing ? (
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
              if (e.key === "Escape") { setDraft(name); setEditing(false); }
            }}
            onClick={(e) => e.stopPropagation()}
            maxLength={MAX_NOMBRE_EQUIPO}
            autoFocus
            className="w-full max-w-[8rem] rounded-md border border-gold-300/40 bg-black/25 px-1.5 py-0.5 text-center font-display text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-cream outline-none focus:border-gold-300/70 md:text-[0.86rem]"
            aria-label="Nombre del equipo"
          />
        ) : (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setDraft(name); setEditing(true); }}
            className="score-team max-w-full truncate rounded px-1 font-display text-[0.72rem] font-semibold uppercase leading-none tracking-[0.16em] text-cream/90 transition hover:text-gold-200 md:text-[0.86rem]"
            title="Tocá para editar el nombre"
            aria-label={`Editar nombre: ${name}`}
          >
            {name}
          </button>
        )}
        <span
          className="score-value mt-1 font-display text-[clamp(2.5rem,10.5vw,4rem)] font-bold leading-[0.78] tracking-[-0.035em] text-cream md:mt-2 md:text-[4.5rem]"
          style={{
            fontVariantNumeric: "lining-nums tabular-nums",
            textShadow:
              "0 2px 2px rgba(0,0,0,0.38), 0 0 24px rgba(229,185,76,0.06)",
          }}
        >
          {score}
        </span>
        <p className="sr-only" aria-live="polite">
          {score} puntos para {name}
        </p>
      </div>

      <div className="mt-1 flex min-h-0 flex-1 flex-col md:mt-2">
        <MatchGroup label="malas" count={malas} start={0} score={score} />

        {buenas > 0 ? (
          <div
            className="my-0.5 flex w-full shrink-0 items-center px-2 md:my-1 md:px-4"
            aria-hidden="true"
          >
            <span className="chalk-rule" />
          </div>
        ) : null}

        <MatchGroup
          label="buenas"
          count={buenas}
          start={malas}
          score={score}
        />
      </div>

      <div className="mt-1.5 flex shrink-0 items-center justify-center gap-3 md:mt-3 md:gap-4">
        <button
          type="button"
          onClick={(evento) => {
            evento.stopPropagation();
            onRemove();
          }}
          disabled={!puedeRestar}
          aria-label={`Restar un punto a ${name}`}
          className="score-action score-action--minus"
        >
          <MinusIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={(evento) => {
            evento.stopPropagation();
            onAdd();
          }}
          disabled={!puedeSumar}
          aria-label={`Sumar un punto a ${name}`}
          className="score-action score-action--plus"
        >
          <PlusIcon className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}
