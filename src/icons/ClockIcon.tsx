// src/icons/ClockIcon.tsx
import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export default function ClockIcon({ className, ...props }: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      className={className}
      {...props}
    >
      {/* outer circle */}
      <circle cx="11" cy="11" r="10" stroke="#F59E0B" strokeWidth="2" />

      {/* clock hand */}
      <path
        d="M11 5V11L15 13"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
