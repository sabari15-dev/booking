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
    <div className="rounded-xl border bg-white p-6">
      <h3 className="mb-4 font-semibold">
        Selected Employees
      </h3>

      <div className="space-y-3">
        {employees.map((e) => (
          <div key={e.id} className="rounded-lg bg-slate-50 p-3">
            <p className="font-medium">{e.name}</p>
            <p className="text-sm text-slate-500">{e.email}</p>
            <p className="text-xs text-slate-400">{e.department}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
