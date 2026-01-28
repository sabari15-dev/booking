import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export default function SearchIcon({ className, ...props }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Outer circle */}
      <path
        d="M6.00008 11.3333C8.9456 11.3333 11.3334 8.94551 11.3334 5.99999C11.3334 3.05447 8.9456 0.666656 6.00008 0.666656C3.05456 0.666656 0.666748 3.05447 0.666748 5.99999C0.666748 8.94551 3.05456 11.3333 6.00008 11.3333Z"
        stroke="#99A1AF"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Handle */}
      <path
        d="M10.0001 10L11.6667 11.6667"
        stroke="#99A1AF"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
