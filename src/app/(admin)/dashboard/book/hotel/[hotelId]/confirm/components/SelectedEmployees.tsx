"use client";

import { Employee } from "../../../types";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function SelectedEmployees({
  employees,
}: {
  employees: Employee[];
}) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      {/* HEADER */}
      <div className="flex items-center gap-2 mb-4">
        <img src="/icons/user-icon.svg" className="h-5 w-5" alt="" />
        <h3 className="text-lg font-semibold text-[#101828]">
          Selected Employees ({employees.length})
        </h3>
      </div>

      {/* LIST */}
      <div className="space-y-3 max-h-[260px] overflow-auto">
        {employees.map((emp) => (
          <div
            key={emp.id}
            className="rounded-xl bg-[#F9FAFB] p-3 space-y-2"
          >
            {/* TOP */}
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-[#EF7D05] to-[#16A9A7] text-white text-xs font-bold">
                {getInitials(emp.name)}
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold text-[#101828]">
                  {emp.name}
                </p>
                <p className="text-xs text-[#6A7282]">{emp.id}</p>
              </div>
            </div>

            {/* DETAILS */}
            <div className="space-y-1 text-sm text-[#4A5565]">
              <div className="flex items-center gap-2">
                <img src="/icons/mail.svg" className="h-3 w-3" />
                <span>{emp.email}</span>
              </div>

              <div className="flex items-center gap-2">
                <img src="/icons/briefcase.svg" className="h-3 w-3" />
                <span>{emp.department}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
