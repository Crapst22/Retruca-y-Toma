import { cn } from "@/lib/cx";
import { fosforosEncendidos } from "@/lib/game";
import { MatchstickSquare } from "./MatchstickSquare";
import { MinusIcon, PlusIcon } from "./Icons";

type ScoreColumnProps = {
  label: "nosotros" | "ellos";
  score: number;
  target: number;
  malas: number;
  buenas: number;
  ready: boolean;
  onAdd: () => void;
  onRemove: () => void;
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
  label,
  score,
  target,
  malas,
  buenas,
  ready,
  onAdd,
  onRemove,
  className,
}: ScoreColumnProps) {
  const puedeRestar = ready && score > 0;
  const puedeSumar = ready && score < target;

  return (
    <section
      aria-label={`Tanteador de ${label}`}
      title={puedeSumar ? `Tocá este lado para sumar un punto a ${label}` : undefined}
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
        <span className="score-team font-display text-[0.72rem] font-semibold uppercase leading-none tracking-[0.16em] text-cream/90 md:text-[0.86rem]">
          {label}
        </span>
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
          {score} puntos para {label}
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
          aria-label={`Restar un punto a ${label}`}
          className="score-action score-action--minus"
        >
          <MinusIcon className="h-4 w-4 md:h-[1.1rem] md:w-[1.1rem]" />
          <span className="score-action__label">restar</span>
        </button>
        <button
          type="button"
          onClick={(evento) => {
            evento.stopPropagation();
            onAdd();
          }}
          disabled={!puedeSumar}
          aria-label={`Sumar un punto a ${label}`}
          className="score-action score-action--plus"
        >
          <PlusIcon className="h-4 w-4 md:h-[1.1rem] md:w-[1.1rem]" strokeWidth={2.2} />
          <span className="score-action__label">sumar</span>
        </button>
      </div>
    </section>
  );
}
