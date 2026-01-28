"use client";

import { Bus } from "../../types";

interface Props {
  bus: Bus;
}

export default function BusHeader({ bus }: Props) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      {/* TOP ROW */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {/* ICON */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-600">
            🚌
          </div>

          {/* OPERATOR */}
          <div>
            <p className="text-lg font-semibold text-gray-900">
              {bus.operator}
            </p>
            <p className="text-sm text-gray-500">
              {bus.busType} • MH02AB1234
            </p>
          </div>
        </div>

        {/* RATING */}
        {bus.rating && (
          <div className="flex items-center gap-1 rounded-full bg-purple-100 px-2 py-1 text-sm font-medium text-purple-600">
            {bus.rating}
            <span className="text-yellow-400">★</span>
          </div>
        )}
      </div>

      {/* TIME ROW */}
      <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center">
        {/* DEPARTURE */}
        <div>
          <p className="text-2xl font-bold text-gray-900">
            {bus.departureTime}
          </p>
          <p className="text-sm text-gray-600">{bus.from}</p>
          <p className="text-xs text-gray-400">
            Mumbai Bus Stand
          </p>
        </div>

        {/* DURATION */}
        <div className="px-6 text-center">
          <p className="text-sm text-gray-500">
            {bus.duration}
          </p>

          <div className="my-1 h-px w-24 bg-gray-200" />

          <p className="text-xs font-medium text-purple-600">
            {bus.operator}
          </p>
        </div>

        {/* ARRIVAL */}
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">
            {bus.arrivalTime}
          </p>
          <p className="text-sm text-gray-600">{bus.to}</p>
          <p className="text-xs text-gray-400">
            Pune Bus Depot
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="my-6 h-px bg-gray-100" />

      {/* META INFO */}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 text-sm">
        <div>
          <p className="text-gray-500">Bus Type</p>
          <p className="font-medium text-gray-900">
            {bus.busType}
          </p>
        </div>

        <div>
          <p className="text-gray-500">Seat Type</p>
          <p className="font-medium text-gray-900">
            Sleeper
          </p>
        </div>

        <div>
          <p className="text-gray-500">Seats Available</p>
          <p className="font-medium text-gray-900">
            {bus.seatsAvailable}
          </p>
        </div>

        <div>
          <p className="text-gray-500">Travel Date</p>
          <p className="font-medium text-gray-900">
            December 25th, 2025
          </p>
        </div>
      </div>
    </div>
  );
}
