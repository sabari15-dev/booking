"use client";

import { useRouter } from "next/navigation";
import { Bus } from "../../../types";

interface Props {
  bus: Bus;
  totalFare: number;
  employeeCount?: number;
}

export default function BusDetailsHeader({
  bus,
  totalFare,
  employeeCount,
}: Props) {
  const router = useRouter();

  return (
    <div className="mb-6">
      <button
        onClick={() => router.back()}
        className="mb-3 text-sm text-gray-500 hover:text-gray-700"
      >
        ← Back to Search Results
      </button>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Bus Details
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {bus.from} → {bus.to}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-gray-500">Total Fare</p>
          <p className="text-2xl font-bold text-orange-500">
            ₹{totalFare.toLocaleString()}
          </p>

          {employeeCount && (
            <p className="text-xs text-gray-400">
              {employeeCount} employee{employeeCount > 1 ? "s" : ""}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
