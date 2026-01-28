import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export default function UsersIcon({ className, ...props }: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M15 7V5C15 3.93913 14.5786 2.92172 13.8284 2.17157C13.0783 1.42143 12.0609 1 11 1H5C3.93913 1 2.92172 1.42143 2.17157 2.17157C1.42143 2.92172 1 3.93913 1 5V7"
        stroke="#EF7D05"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M1.00024 1.00024C1.858 1.22261 2.61764 1.72351 3.15992 2.42431C3.70221 3.1251 3.99644 3.98613 3.99644 4.87224C3.99644 5.75835 3.70221 6.61938 3.15992 7.32018C2.61764 8.02098 1.858 8.52187 1.00024 8.74424"
        stroke="#EF7D05"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M4.00024 6.87024V4.87024C3.99958 3.98397 3.7046 3.12302 3.16161 2.42256C2.61862 1.7221 1.85837 1.22181 1.00024 1.00024"
        stroke="#EF7D05"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M5 9C7.20914 9 9 7.20914 9 5C9 2.79086 7.20914 1 5 1C2.79086 1 1 2.79086 1 5C1 7.20914 2.79086 9 5 9Z"
        stroke="#EF7D05"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
