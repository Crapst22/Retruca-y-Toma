import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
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

export function GearIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="3.1" />
      <circle cx="12" cy="12" r="7" />
      <path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </IconBase>
  );
}

export function ResetIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 10a8 8 0 1 1 2.34 5.66" />
      <path d="M4 4v6h6" />
    </IconBase>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 6v12M6 12h12" />
    </IconBase>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6 12h12" />
    </IconBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </IconBase>
  );
}

export function CardsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect
        x="8.4"
        y="3.4"
        width="9.4"
        height="13.6"
        rx="1.5"
        transform="rotate(9 13.1 10.2)"
      />
      <rect
        x="6.2"
        y="6.6"
        width="9.4"
        height="13.6"
        rx="1.5"
        transform="rotate(-9 10.9 13.4)"
      />
      <path d="M10.9 10.4c-.6.9-1.3 1.5-1.3 2.4a1.35 1.35 0 0 0 2.7 0c0-.9-.7-1.5-1.4-2.4Z" />
      <path d="M10.9 15.1v1.6" />
    </IconBase>
  );
}
