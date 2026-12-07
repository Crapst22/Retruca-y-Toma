"use client";

import { cn } from "@/lib/cx";
import { Basto, Copa, Espada, Oro } from "./Suits";

type RetrucaDeckCardProps = {
  started: boolean;
  phrase: string | null;
  cardNumber: number;
  totalCards: number;
  onNext: () => void;
  ready: boolean;
  isShuffling: boolean;
};

function tamanoFrase(frase: string): string {
  if (frase.length > 88) return "text-[clamp(1rem,4.5vw,1.45rem)]";
  if (frase.length > 62) return "text-[clamp(1.12rem,5.1vw,1.7rem)]";
  if (frase.length > 34) return "text-[clamp(1.3rem,5.9vw,2.1rem)]";
  return "text-[clamp(1.55rem,6.8vw,2.5rem)]";
}

export function RetrucaDeckCard({
  started,
  phrase,
  cardNumber,
  totalCards,
  onNext,
  ready,
  isShuffling,
}: RetrucaDeckCardProps) {
  const revealKey = started ? `carta-${cardNumber}` : "intro";
  const esUltima = started && totalCards > 0 && cardNumber >= totalCards;

  return (
    <div className={cn("relative mb-2 mr-2 w-full max-w-[380px] md:mb-0 md:mr-0", isShuffling && "deck-shuffling")}>
      <button
        type="button"
        onClick={onNext}
        disabled={!ready}
        className={cn(
          "deck-card group relative block w-full touch-manipulation overflow-visible rounded-[1.4rem] text-ink outline-none",
          "transition-transform duration-300 md:hover:-translate-y-1",
          "active:translate-y-0 active:scale-[0.995]",
        )}
      >
        <span aria-hidden="true" className="deck-stack-card riffle-card riffle-l riffle-l1" />
        <span aria-hidden="true" className="deck-stack-card riffle-card riffle-r riffle-r1" />
        <span aria-hidden="true" className="deck-stack-card riffle-card riffle-l riffle-l2" />
        <span aria-hidden="true" className="deck-stack-card riffle-card riffle-r riffle-r2" />
        <span aria-hidden="true" className="deck-stack-card riffle-card riffle-l riffle-l3" />
        <span aria-hidden="true" className="deck-stack-card riffle-card riffle-r riffle-r3" />

        <span
          className="deck-card__face absolute inset-0 overflow-hidden rounded-[1.4rem] shadow-card"
        >
          <span
            aria-hidden="true"
            className="deck-card__paper absolute inset-0"
          />
          <span
            aria-hidden="true"
            className="absolute inset-[6px] rounded-[1.05rem] border border-gold-500/60"
          />
          <span
            aria-hidden="true"
            className="absolute inset-[10px] rounded-[0.85rem] border border-gold-500/20"
          />

          <Espada className="absolute left-3 top-3 z-10 h-4 w-4 text-gold-600/85 md:left-4 md:top-4 md:h-5 md:w-5" />
          <Copa className="absolute right-3 top-3 z-10 h-4 w-4 text-gold-600/85 md:right-4 md:top-4 md:h-5 md:w-5" />
          <Oro className="absolute bottom-3 left-3 z-10 h-4 w-4 text-gold-600/85 md:bottom-4 md:left-4 md:h-5 md:w-5" />
          <Basto className="absolute bottom-3 right-3 z-10 h-4 w-4 text-gold-600/85 md:bottom-4 md:right-4 md:h-5 md:w-5" />

          <span
            aria-hidden="true"
            className="absolute left-1/2 top-2.5 z-10 -translate-x-1/2 whitespace-nowrap font-mono text-[0.48rem] uppercase tracking-[0.32em] text-gold-600/85 md:top-4 md:text-[0.58rem]"
          >
            Retruca y Toma
          </span>

          <span
            aria-hidden="true"
            className="absolute right-8 top-3 z-10 font-mono text-[0.5rem] font-medium tracking-[0.14em] text-ink/55 md:right-10 md:top-4 md:text-[0.6rem]"
          >
            {isShuffling
              ? "Barajando"
              : started
                ? `${cardNumber} / ${totalCards}`
                : `${totalCards} ${totalCards === 1 ? "carta" : "cartas"}`}
          </span>

          <span className={cn(
            "deck-card__content relative z-10 flex h-full flex-col items-center justify-center px-8 py-7 md:px-12 md:py-14",
            isShuffling && "deck-card__content--shuffle",
          )}>
            <span
              key={revealKey}
              className={cn(
                "flex max-w-[27rem] flex-col items-center text-center",
                !isShuffling && "card-turn",
              )}
            >
              {isShuffling ? (
                <>
                  <span aria-hidden="true" className="mb-2 flex items-center gap-2 text-gold-600/80">
                    <Espada className="h-4 w-4" />
                    <Basto className="h-4 w-4" />
                    <Oro className="h-4 w-4" />
                    <Copa className="h-4 w-4" />
                  </span>
                  <span className="shuffle-caption font-display text-[clamp(1.15rem,4.8vw,2rem)] font-semibold leading-none text-ink">
                    Barajando...
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-ink/55 md:text-[0.56rem]"
                  >
                    Se mezcla para una nueva ronda
                  </span>
                </>
              ) : started && phrase ? (
                <span
                  className={cn(
                    "text-balance font-display font-semibold leading-[1.12] text-ink",
                    tamanoFrase(phrase),
                  )}
                >
                  {phrase}
                </span>
              ) : (
                <>
                  <span aria-hidden="true" className="mb-2 flex items-center gap-2 text-gold-600/80">
                    <Espada className="h-4 w-4" />
                    <Basto className="h-4 w-4" />
                    <Oro className="h-4 w-4" />
                    <Copa className="h-4 w-4" />
                  </span>
                  <span className="text-balance font-display text-[clamp(1.45rem,6.2vw,2.2rem)] font-semibold leading-[1.05] text-ink">
                    Tocá para empezar
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-ink/55 md:text-[0.58rem]"
                  >
                    Una prenda o trago por mano
                  </span>
                </>
              )}
            </span>
          </span>

          <span
            aria-hidden="true"
            className="deck-card__hint absolute inset-x-10 bottom-2.5 z-10 text-center font-mono text-[0.46rem] uppercase tracking-[0.16em] text-ink/50 md:bottom-4 md:text-[0.52rem]"
          >
            {isShuffling
              ? "las cartas vuelven a estar disponibles"
              : esUltima
                ? "tocá para barajar de nuevo"
                : started
                  ? "tocá para repartir la siguiente"
                  : totalCards > 0
                    ? `no se repite hasta completar ${totalCards === 1 ? "la carta" : `las ${totalCards}`}`
                    : "agregá cartas desde el gestor"}
          </span>

          <span key={`brillo-${revealKey}`} aria-hidden="true" className="card-sheen absolute inset-0 z-20" />
        </span>

        <span className="sr-only">
          {isShuffling
            ? "Barajando el mazo. Las cartas vuelven a estar disponibles."
            : esUltima
              ? `Carta ${cardNumber} de ${totalCards}. Tocá para barajar de nuevo.`
              : started
                ? `Carta ${cardNumber} de ${totalCards}. Tocá para repartir la siguiente carta.`
                : totalCards > 0
                  ? `Mazo de ${totalCards} ${totalCards === 1 ? "carta" : "cartas"}. Una prenda o trago por mano.`
                  : "El mazo está vacío. Agregá cartas desde el gestor de mazos."}
        </span>
      </button>
    </div>
  );
}
