// icons/EyeIcon.tsx
import React from "react";

type IconProps = {
  className?: string;
};

export default function EyeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 3C4 3 1.33 6 1 8c.33 2 3 5 7 5s6.67-3 7-5c-.33-2-3-5-7-5Z"
        stroke="#EF7D05"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="2" stroke="#EF7D05" strokeWidth="1.5" />
    </svg>
  );
}
