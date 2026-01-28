"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import AdminBookingFlow from "./components/AdminBookingFlow";
import BookingGrid from "./components/BookingGrid";
import ContinueButton from "../../../components/admin/ContinueButton";

export default function SuperAdminBookingPage() {
  const router = useRouter();
  const [selected, setSelected] = React.useState("");

  return (
    <div className="w-full">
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
      <AdminBookingFlow currentStep={1} />

      {/* Main Card */}
      <div className="mt-6 rounded-2xl border border-gray-200 bg-white px-6 py-8 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Select Booking Type
        </h2>

        {/* Existing booking grid */}
        <BookingGrid selected={selected} onSelect={setSelected} />

        {/* Holiday Packages – full width */}
        <button
          type="button"
          onClick={() => setSelected("holiday")}
          className={`mt-6 flex w-full cursor-pointer items-center justify-between rounded-xl border p-4 transition-all duration-200
            ${
              selected === "holiday"
                ? "border-blue-600 bg-blue-50 shadow-sm"
                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm"
            }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
              <Image
                src="/icons/holiday-icon.svg"
                alt="Holiday Packages"
                width={20}
                height={20}
              />
            </div>

            <div className="text-left">
              <p className="font-medium text-gray-900">
                Holiday Packages
              </p>
              <p className="text-sm text-gray-500">
                Explore curated travel packages
              </p>
            </div>
          </div>

          <Image
            src="/icons/rightArrow-icon.svg"
            alt="Arrow"
            width={16}
            height={16}
            className="opacity-60"
          />
        </button>

        {/* Continue */}
        <div className="mt-8 flex justify-end">
          <ContinueButton
            disabled={!selected}
            onClick={() => router.push(`/dashboard/book/${selected}`)}
          />
        </div>
      </div>
    </div>
  );
}
