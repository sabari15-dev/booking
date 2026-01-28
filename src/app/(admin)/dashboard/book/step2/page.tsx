"use client";

import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

import AdminBookingFlow from "../components/AdminBookingFlow";
import EmployeeGrid from "./components/EmployeeGrid";
import EmployeeSearch from "./components/EmployeeSearch";
import ContinueButton from "../../../../components/admin/ContinueButton";

export default function Step2SelectEmployees() {
  const router = useRouter();
  const params = useSearchParams();

  const bookingType = params.get("type") || "";
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);

  return (
    <div className="w-full py-6 sm:py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Super Admin Booking
        </h1>
        <p className="text-sm text-gray-500">
          Book travel for one or multiple employees directly — no approval needed
        </p>
      </div>

      {/* Stepper */}
      <AdminBookingFlow currentStep={2} />

      {/* Main Card */}
      <div className="mt-6 rounded-2xl border border-gray-200 bg-white px-6 py-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Select Employees</h2>

          <span className="rounded-full px-3 py-1 text-xs font-semibold bg-orange-50 text-orange-600 uppercase">
            {bookingType}
          </span>
        </div>

        <p className="text-sm text-gray-500 mb-4">
          Choose one or more employees to book for ({selectedEmployees.length} selected)
        </p>

        {/* Search */}
        <EmployeeSearch />

        {/* Employee Cards */}
        <EmployeeGrid
          selected={selectedEmployees}
          onToggle={(id: string) =>
            setSelectedEmployees(prev =>
              prev.includes(id)
                ? prev.filter(e => e !== id)
                : [...prev, id]
            )
          }
        />

        {/* Footer Buttons */}
        <div className="mt-8 flex justify-between">
          <button
            onClick={() => router.back()}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm"
          >
            Back
          </button>

          <ContinueButton
            disabled={selectedEmployees.length === 0}
            onClick={() =>
              router.push(
                `/dashboard/book/step3?type=${bookingType}&employees=${selectedEmployees.join(",")}`
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
