import * as React from "react";

export type IconProps = React.SVGProps<SVGSVGElement> & { className?: string };

export default function InsuranceIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 22"
      fill="none"
      className={className}
      stroke="#10B981"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M17 12c0 5-3.5 7.5-7.66 8.95A1 1 0 018.34 21C4.5 19.5 1 17 1 12V5c0-.55.45-1 1-1 2 0 4.5-1.2 6.24-2.72a1 1 0 011.52 0C11.5 2.8 14 4 16 4c.55 0 1 .45 1 1v7Z" />
      <path d="M6 11l3 3l5-5" />
    </svg>
  );
}
