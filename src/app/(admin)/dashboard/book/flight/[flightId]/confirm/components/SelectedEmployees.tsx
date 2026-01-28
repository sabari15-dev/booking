"use client";

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  avatarInitials?: string;
}

interface Props {
  employees: Employee[];
}

export default function SelectedEmployees({ employees }: Props) {
  return (
    <div className="w-full rounded-xl border border-[#E5E7EB] bg-white p-5">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF7ED]">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#EF7D05"
            strokeWidth="2"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <h3 className="text-sm font-semibold text-[#0F172A]">
          Selected Employees ({employees.length})
        </h3>
      </div>

      <div className="space-y-4">
        {employees.map((emp) => (
          <div
            key={emp.id}
            className="flex items-start gap-3 rounded-lg bg-[#F9FAFB] p-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EF7D05] text-sm font-semibold text-white">
              {emp.avatarInitials ??
                emp.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
            </div>

            <div className="text-sm">
              <p className="font-medium text-[#0F172A]">
                {emp.name}
              </p>
              <p className="text-[#6A7282]">{emp.email}</p>
              <p className="text-xs text-[#6A7282]">
                {emp.department}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
