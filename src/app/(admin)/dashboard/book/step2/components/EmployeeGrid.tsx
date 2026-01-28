import React from "react";
import EmployeeCard from "./EmployeeCard";

const employees = [
  { id: "1", name: "Sarah Johnson", code: "EMP-1234", dept: "Engineering" },
  { id: "2", name: "Michael Chen", code: "EMP-1235", dept: "Sales" },
  { id: "3", name: "Priya Sharma", code: "EMP-1236", dept: "Marketing" },
  { id: "4", name: "Rahul Verma", code: "EMP-1237", dept: "Operations" },
  { id: "5", name: "Emily White", code: "EMP-1238", dept: "HR" },
  { id: "6", name: "David Lee", code: "EMP-1239", dept: "Finance" },
  { id: "7", name: "Anita Patel", code: "EMP-1240", dept: "Engineering" },
  { id: "8", name: "James Wilson", code: "EMP-1241", dept: "Sales" },
];

export default function EmployeeGrid({ selected, onToggle }: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      {employees.map((emp) => (
        <EmployeeCard
          key={emp.id}
          {...emp}
          selected={selected.includes(emp.id)}
          onClick={() => onToggle(emp.id)}
        />
      ))}
    </div>
  );
}
