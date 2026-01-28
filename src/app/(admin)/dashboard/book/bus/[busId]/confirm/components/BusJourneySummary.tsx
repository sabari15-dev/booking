"use client";

import { Bus } from "../../../types";

interface Props {
  bus: Bus;
}

export default function BusJourneySummary({ bus }: Props) {
  return (
    <div className="rounded-xl border bg-white p-6">
      {/* HEADER */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A]">
            {bus.operator}
          </h3>
          <p className="text-xs text-[#6A7282]">
            {bus.busType}
          </p>
        </div>

        <div className="flex items-center gap-1 text-sm font-medium">
          ⭐ {bus.rating}
        </div>
      </div>

      {/* JOURNEY */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold text-[#0F172A]">
            {bus.departureTime}
          </p>
          <p className="text-xs text-[#6A7282]">
            {bus.from}
          </p>
        </div>

        <div className="text-center">
          <p className="text-xs text-[#6A7282]">
            {bus.duration}
          </p>
          <p className="text-xs text-green-600">
            Direct
          </p>
        </div>

        <div>
          <p className="text-xl font-semibold text-[#0F172A]">
            {bus.arrivalTime}
          </p>
          <p className="text-xs text-[#6A7282]">
            {bus.to}
          </p>
        </div>
      </div>

      {/* META */}
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-[#4A5565]">
        <div>
          <p className="text-xs text-[#6A7282]">Bus Type</p>
          <p>{bus.busType}</p>
        </div>

        <div>
          <p className="text-xs text-[#6A7282]">Seats Available</p>
          <p>{bus.seatsAvailable}</p>
        </div>
      </div>
    </div>
  );
}
