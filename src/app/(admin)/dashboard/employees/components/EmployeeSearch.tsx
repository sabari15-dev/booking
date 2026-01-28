"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface EmployeeSearchProps {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  departmentFilter: string;
  onDepartmentFilterChange: (value: string) => void;
}

export default function EmployeeSearch({
  searchQuery,
  onSearchQueryChange,
  departmentFilter,
  onDepartmentFilterChange,
}: EmployeeSearchProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const departments = [
    "All Departments",
    "Engineering",
    "Sales",
    "Marketing",
    "Operations",
    "HR",
  ];

  return (
    <div className="mt-6 rounded-2xl bg-white px-4 py-4 sm:px-6 sm:py-5 border border-[#E5E7EB] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

        {/* SEARCH BAR */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search by name, email, or employee ID..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-11 w-full bg-[#F9FAFB] border border-[#E4E7EC]
                       rounded-lg pl-10 pr-3 text-sm text-[#101828]
                       placeholder:text-[#9CA3AF]
                       focus:outline-none focus:ring-2 focus:ring-[#EF7D05]"
          />
          <Image
            src="/icons/search-icon.svg"
            alt="search"
            width={16}
            height={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70"
          />
        </div>

        {/* DROPDOWN */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex items-center justify-between h-11 min-w-[180px]
                       rounded-lg border border-[#E4E7EC] bg-white px-3 text-sm
                       text-[#101828] hover:bg-gray-50 transition"
          >
            {departmentFilter}
            <Image
              src="/icons/chevron-down.svg"
              alt="dropdown"
              width={14}
              height={14}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>

          {/* DROPDOWN MENU */}
          {open && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white shadow-lg border border-[#E4E7EC] z-20 overflow-hidden">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => {
                    onDepartmentFilterChange(dept);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm transition 
                    ${
                      dept === departmentFilter
                        ? "bg-orange-50 text-orange-600 font-medium"
                        : "text-[#101828] hover:bg-gray-50"
                    }
                  `}
                >
                  {dept}
                </button>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
