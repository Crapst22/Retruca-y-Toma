import type { SVGProps } from "react";

type SuitProps = SVGProps<SVGSVGElement>;

function SuitBase({ children, ...props }: SuitProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function Espada(props: SuitProps) {
  return (
    <SuitBase {...props}>
      <path d="M12 2.7 14 6.3v7.2h-4V6.3Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M7.6 13.5h8.8M12 13.5v5.2M9.2 20.3h5.6" />
      <path d="M12 2.7 14 6.3v7.2h-4V6.3Z" />
    </SuitBase>
  );
}

export function Basto(props: SuitProps) {
  return (
    <SuitBase {...props}>
      <path d="M12 21V5.8" />
      <path d="M12 5.6c-1.7-1.2-2.2-2.9-1.2-3.8 1.1-.9 2.5-.4 2.9.8.4 1.2-.1 2.2-1.7 3Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M12 9.7c1.4-.6 2.7-.4 3.6.4M12 13.9c-1.5-.6-2.8-.3-3.7.6M12 17.9c1.2-.5 2.4-.3 3.2.4" />
    </SuitBase>
  );
}

export function Oro(props: SuitProps) {
  return (
    <SuitBase {...props}>
      <circle cx="12" cy="12" r="8.7" />
      <circle cx="12" cy="12" r="5.6" fill="currentColor" fillOpacity="0.12" />
      <path d="M12 8.2v7.6M9.9 10.2h4.2M9.9 13.8h4.2" />
    </SuitBase>
  );
}

export function Copa(props: SuitProps) {
  return (
    <SuitBase {...props}>
      <path d="M6.3 3.4h11.4c0 4.3-2.3 7.1-5.7 7.1s-5.7-2.8-5.7-7.1Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M6.3 3.4h11.4c0 4.3-2.3 7.1-5.7 7.1s-5.7-2.8-5.7-7.1ZM12 10.5v7.2M8.4 20.4h7.2" />
    </SuitBase>
  );
}
