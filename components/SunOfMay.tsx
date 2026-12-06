import Image from "next/image";

import { cn } from "@/lib/cx";

type SunOfMayProps = {
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function SunOfMay({
  className,
  sizes = "256px",
  priority = false,
}: SunOfMayProps) {
  return (
    <Image
      src="/sol%20de%20mayo.png"
      alt=""
      aria-hidden="true"
      width={2000}
      height={2000}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={cn("pointer-events-none select-none", className)}
    />
  );
}
