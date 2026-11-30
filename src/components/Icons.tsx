import type { SVGProps } from "react";

export function DitoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 8H33C46.8071 8 56 17.5 56 32C56 46.5 46.8071 56 33 56H10V40.5L25.5 32L10 23.5V8ZM24 21V26.2L35.2 32L24 37.8V43H32.5C39.2 43 43 38.6 43 32C43 25.4 39.2 21 32.5 21H24Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5 12H19M19 12L13 6M19 12L13 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuDots(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <circle cx="4.5" cy="4.5" r="1.75" fill="currentColor" />
      <circle cx="11.5" cy="4.5" r="1.75" fill="currentColor" />
      <circle cx="4.5" cy="11.5" r="1.75" fill="currentColor" />
      <circle cx="11.5" cy="11.5" r="1.75" fill="currentColor" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5 5L15 15M15 5L5 15"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
