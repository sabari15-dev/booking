"use client";

import React from "react";

interface EmployeeSearchProps {
  value?: string;
  onChange?: (value: string) => void;
  showSelectAll?: boolean;
  onSelectAll?: () => void;
}

export default function EmployeeSearch({
  value = "",
  onChange,
  showSelectAll = true,
  onSelectAll
}: EmployeeSearchProps) {
  return (
    <div className="flex items-center justify-between mb-6">

      {/* Search Bar */}
      <div className="relative w-full max-w-xl">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder="Search employees by name, email, ID, or department…"
          className="
            w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-4 
            text-sm text-gray-700 placeholder-gray-400
            focus:border-gray-400 focus:ring-0
          "
        />

        {/* Search Icon */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          className="absolute left-3 top-2.5 text-gray-400"
        >
          <path
            d="M8.33317 15C12.015 15 15 12.015 15 8.33333C15 4.65152 12.015 1.66667 8.33317 1.66667C4.65136 1.66667 1.6665 4.65152 1.6665 8.33333C1.6665 12.015 4.65136 15 8.33317 15Z"
            stroke="#98A2B3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M18.3332 18.3333L13.3332 13.3333"
            stroke="#98A2B3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Select All Button (Optional) */}
      {showSelectAll && (
        <button
          onClick={onSelectAll}
          className="ml-4 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Select All
        </button>
      )}
    </div>
  );
}
