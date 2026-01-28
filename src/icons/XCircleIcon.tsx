// src/icons/XCircleIcon.tsx
import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export default function XCircleIcon({ className, ...props }: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      className={className}
      {...props}
    >
      <circle
        cx="11"
        cy="11"
        r="10"
        stroke="#4A5565"
        strokeWidth="2"
      />
      <path
        d="M7 7L15 15"
        stroke="#4A5565"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 15L15 7"
        stroke="#4A5565"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
