"use client";

import { useState } from "react";

export default function FlightSearchBar() {
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("oneway");

  const activeTab =
    "cursor-pointer rounded-lg bg-[#EF7D05] px-3 py-1.5 text-sm font-medium text-white transition hover:bg-[#e06f00] hover:shadow-md hover:-translate-y-[1px] active:scale-95";

  const inactiveTab =
    "cursor-pointer rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-[#0F172A] transition hover:bg-gray-200 hover:shadow-sm hover:-translate-y-[1px] active:scale-95";

  return (
    <div className="mt-4 w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Trip Type */}
      <div className="mb-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTripType("oneway")}
          className={tripType === "oneway" ? activeTab : inactiveTab}
        >
          <span className="cursor-pointer">One Way</span>
        </button>

        <button
          type="button"
          onClick={() => setTripType("roundtrip")}
          className={tripType === "roundtrip" ? activeTab : inactiveTab}
        >
          <span className="cursor-pointer">Round Trip</span>
        </button>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-12 gap-3">
        {/* From */}
        <div className="col-span-2">
          <label className="mb-1 block text-sm font-medium text-[#334155]">
            From
          </label>
          <input
            value="Mumbai"
            readOnly
            className="w-full rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
          />
        </div>

        {/* Swap */}
        <div className="col-span-1 flex items-end justify-center pb-2">
          <button
            type="button"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition hover:bg-orange-50 active:scale-95"
          >
            <img
              src="/icons/swap-icon.svg"
              alt="Swap"
              className="h-5 w-5 cursor-pointer opacity-60 transition hover:opacity-100"
            />
          </button>
        </div>

        {/* To */}
        <div className="col-span-2">
          <label className="mb-1 block text-sm font-medium text-[#334155]">
            To
          </label>
          <input
            value="Delhi"
            readOnly
            className="w-full rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
          />
        </div>

        {/* Departure */}
        <div className="col-span-2">
          <label className="mb-1 block text-sm font-medium text-[#334155]">
            Departure
          </label>
          <input
            value="Dec 15, 2025"
            readOnly
            className="w-full rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
          />
        </div>

        {/* Travellers */}
        <div className="col-span-2">
          <label className="mb-1 block text-sm font-medium text-[#334155]">
            Travellers
          </label>
          <input
            value="1 Traveller"
            readOnly
            className="w-full rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
          />
        </div>

        {/* Class */}
        <div className="col-span-2">
          <label className="mb-1 block text-sm font-medium text-[#334155]">
            Class
          </label>
          <input
            value="Economy"
            readOnly
            className="w-full rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
          />
        </div>
      </div>

      {/* Search Button – Bottom Left */}
      <div className="mt-5 flex justify-start">
        <button
          type="button"
          className="cursor-pointer rounded-lg bg-[#EF7D05] px-6 py-2 text-sm font-medium text-white transition hover:bg-[#e06f00] hover:shadow-md hover:-translate-y-px active:scale-95"
        >
          <span className="cursor-pointer">Search Flights</span>
        </button>
      </div>
    </div>
  );
}
