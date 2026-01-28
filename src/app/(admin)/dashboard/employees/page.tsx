"use client";

import { useState } from "react";
import { employeesDB } from "./data/employeesDB";
import type { Employee } from "./data/employeesDB";

import AddEmployeeButton from "./components/AddEmployeeButton";
import AddEmployeePopup from "./components/AddEmployeePopup";
import EmployeeStats from "./components/EmployeeStats";
import EmployeeSearch from "./components/EmployeeSearch";
import EmployeeTable from "./components/EmployeeTable";

export default function EmployeesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] =
    useState<string>("All Departments");

  const [showAddEmployeePopup, setShowAddEmployeePopup] = useState(false);

  const employees: Employee[] = Object.values(employeesDB);

  const filteredEmployees = employees.filter((employee) => {
    const q = searchQuery.trim().toLowerCase();

    const matchesSearch =
      q === "" ||
      employee.name.toLowerCase().includes(q) ||
      employee.email.toLowerCase().includes(q) ||
      employee.id.toLowerCase().includes(q);

    const matchesDepartment =
      departmentFilter === "All Departments" ||
      employee.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  return (
    <>
      <div className="w-full space-y-6 pt-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-[#101828] sm:text-2xl">
              Employee Management
            </h1>
            <p className="mt-1 text-sm text-[#6A7282]">
              Manage employees and view their booking history
            </p>
          </div>

          <AddEmployeeButton onClick={() => setShowAddEmployeePopup(true)} />
        </div>

        <EmployeeStats employees={employees} />

        <EmployeeSearch
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          departmentFilter={departmentFilter}
          onDepartmentFilterChange={setDepartmentFilter}
        />

        <EmployeeTable employees={filteredEmployees} />
      </div>

      {showAddEmployeePopup && (
        <AddEmployeePopup onClose={() => setShowAddEmployeePopup(false)} />
      )}
    </>
  );
}
