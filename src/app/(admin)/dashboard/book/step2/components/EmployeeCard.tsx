import React from "react";

interface EmployeeCardProps {
  id: string;
  name: string;
  code: string;
  dept: string;
  selected: boolean;
  onClick: () => void;
}

export default function EmployeeCard({
  id,
  name,
  code,
  dept,
  selected,
  onClick
}: EmployeeCardProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 rounded-xl border px-4 py-3 w-full text-left transition-all
        ${
          selected
            ? "border-orange-500 bg-orange-50"
            : "border-gray-200 hover:border-gray-300"
        }
      `}
    >
      {/* Checkbox */}
      <div
        className={`h-5 w-5 rounded-md border flex items-center justify-center 
          ${
            selected
              ? "border-orange-500 bg-orange-500 text-white"
              : "border-gray-300 bg-white"
          }
        `}
      >
        {selected && <span className="text-sm">✓</span>}
      </div>

      {/* Avatar */}
      <div className="h-10 w-10 flex items-center justify-center rounded-full bg-linear-to-br from-green-400 to-green-600 text-white font-semibold text-sm">
        {name
          .split(" ")
          .map((n) => n[0])
          .join("")}
      </div>

      {/* Text */}
      <div>
        <p className="font-medium text-gray-900">{name}</p>
        <p className="text-sm text-gray-500">{code} • {dept}</p>
      </div>
    </button>
  );
}
