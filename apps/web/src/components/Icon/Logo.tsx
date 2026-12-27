import type { FC } from "react";

/**
 * The logo of the brand kit (`docs/brand/logo/svg/inkspace-icon.svg` and `-on-dark.svg`). It is
 * drawn here because an image cannot follow the theme picked in the settings.
 */
export const Logo: FC<{ className: string }> = ({ className }) => (
  <svg viewBox="18.89 18.89 90.21 90.21" className={`shrink-0 ${className}`} aria-hidden="true">
    <g transform="translate(0 2)">
      <rect
        x="38"
        y="32"
        width="52"
        height="62"
        rx="6"
        fill="#ff8a65"
        transform="rotate(-16 64 100)"
      />
      <rect
        x="38"
        y="32"
        width="52"
        height="62"
        rx="6"
        fill="#9fb1ea"
        transform="rotate(16 64 100)"
      />
      <rect
        x="38"
        y="24"
        width="52"
        height="70"
        rx="6"
        className="fill-[light-dark(#2443a6,#ffffff)]"
      />
      <path
        d="M48 44 H80 M48 56 H80 M48 68 H72"
        className="stroke-[light-dark(#ffffff,#2443a6)]"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  </svg>
);
