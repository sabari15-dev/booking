// icons/EllipsisIcon.tsx
import React from "react";

type IconProps = {
  className?: string;
};

export default function EllipsisIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="4"
      viewBox="0 0 16 4"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="2" cy="2" r="2" fill="#4A5565" />
      <circle cx="8" cy="2" r="2" fill="#4A5565" />
      <circle cx="14" cy="2" r="2" fill="#4A5565" />
    </svg>
  );
}
