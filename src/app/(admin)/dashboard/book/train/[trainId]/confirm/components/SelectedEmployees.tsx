"use client";

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
}

interface Props {
  employees: Employee[];
}

export default function SelectedEmployees({ employees }: Props) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-4">

      {/* HEADER */}
      <h3 className="text-lg font-semibold text-[#101828]">
        Selected Employees ({employees.length})
      </h3>

      {/* LIST */}
      <div className="space-y-3">
        {employees.map((emp) => {
          const initials = emp.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2);

          return (
            <div
              key={emp.id}
              className="rounded-xl bg-[#F9FAFB] p-4 space-y-2"
            >
              <div className="flex items-center gap-3">
                {/* AVATAR */}
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-[#EF7D05] to-[#16A9A7] text-xs font-bold text-white">
                  {initials}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#101828]">
                    {emp.name}
                  </p>
                  <p className="text-xs text-[#6A7282]">
                    {emp.id}
                  </p>
                </div>
              </div>

              <div className="text-sm text-[#4A5565] space-y-1">
                <p>{emp.email}</p>
                <p>{emp.department}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
