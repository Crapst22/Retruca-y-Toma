"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cx";
import { SunOfMay } from "./SunOfMay";

type SplashScreenProps = {
  ready: boolean;
};

export function SplashScreen({ ready }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!ready) return;

    const salida = window.setTimeout(() => setLeaving(true), 750);
    const ocultar = window.setTimeout(() => setVisible(false), 1500);

    return () => {
      window.clearTimeout(salida);
      window.clearTimeout(ocultar);
    };
  }, [ready]);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "felt fixed inset-0 z-[60] flex items-center justify-center transition-opacity duration-700 ease-out",
        leaving ? "pointer-events-none opacity-0" : "opacity-100",
      )}
      aria-hidden={leaving ? true : undefined}
    >
      <div className="table-rim" aria-hidden="true">
        <span className="table-rim__wood" />
        <span className="table-rim__inlay" />
      </div>

      <div className="relative z-10 flex items-center justify-center px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <SunOfMay
            priority
            sizes="(max-width: 640px) 110vw, 720px"
            className="splash-sun h-auto w-[clamp(19rem,88vw,44rem)] drop-shadow-[0_0_80px_rgba(229,185,76,0.35)]"
          />
        </div>
        <Image
          src="/logo.png"
          alt="Retruca y Toma"
          width={512}
          height={512}
          priority
          sizes="(max-width: 640px) 200px, 384px"
          className="splash-logo relative z-10 h-auto w-[clamp(11rem,46vw,24rem)] drop-shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
        />
      </div>
    </div>
  );
}
