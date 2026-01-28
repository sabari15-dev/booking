"use client";

import { useRouter, useParams } from "next/navigation";
import Image from "next/image";

import { employeesDB } from "../data/employeesDB";
import type { Employee } from "../data/employeesDB";

import EmployeeDetailsHeader from "./components/EmployeeDetailsHeader";
import EmployeeBookingsTable from "./components/EmployeeBookingsTable";

export default function EmployeeDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const employee: Employee | undefined = employeesDB[id];

  /* ❌ NOT FOUND */
  if (!employee) {
  return (
    <div className="pt-4 sm:pt-6 space-y-6 sm:space-y-8">
      {/* Back */}
      <button
        onClick={() => router.push("/dashboard/employees")}
        className="inline-flex items-center gap-2 text-sm text-[#364153] hover:text-[#101828] transition"
      >
        <Image src="/icons/chevron-left.svg" alt="back" width={16} height={16} />
        Back to Employees
      </button>

      {/* Header */}
      <EmployeeDetailsHeader employee={employee} />

      {/* Bookings */}
      <EmployeeBookingsTable />
    </div>
  );

  }

  /* ✅ MAIN CONTENT */
  return (
    <>
      {/* Back */}
      <button
        onClick={() => router.push("/dashboard/employees")}
        className="inline-flex items-center gap-2 text-sm text-[#364153] hover:text-[#101828] transition"
      >
        <Image src="/icons/chevron-left.svg" alt="back" width={16} height={16} />
        Back to Employees
      </button>

      {/* Header */}
      <EmployeeDetailsHeader employee={employee} />

      {/* Bookings */}
      <EmployeeBookingsTable />
    </>
  );
}
