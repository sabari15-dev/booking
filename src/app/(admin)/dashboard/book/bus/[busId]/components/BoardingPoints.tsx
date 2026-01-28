"use client";

import { BoardingPoint } from "../../types";

interface Props {
  points: BoardingPoint[];
}

export default function BoardingPoints({ points }: Props) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      {/* HEADER */}
      <div className="mb-4 flex items-center gap-2">
        <span className="text-purple-600">📍</span>
        <h3 className="text-base font-semibold text-gray-900">
          Boarding Points
        </h3>
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {points.map((point) => (
          <div key={point.id} className="flex gap-3">
            {/* DOT */}
            <span className="mt-1 h-2 w-2 rounded-full bg-purple-500" />

            {/* CONTENT */}
            <div>
              <p className="text-sm font-medium text-gray-900">
                {point.name}
              </p>

              {point.note && (
                <p className="text-sm text-gray-500">
                  {point.note}
                </p>
              )}

              <p className="text-sm font-medium text-purple-600">
                {point.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
