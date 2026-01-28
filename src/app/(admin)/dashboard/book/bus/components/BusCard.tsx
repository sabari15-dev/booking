"use client";

import { useRouter } from "next/navigation";
import { Bus, BusHighlight } from "../types";

interface BusCardProps extends Bus {}

const highlightLabelMap: Record<BusHighlight, string> = {
  budget: "Budget Friendly",
  best: "Best Value",
  fastest: "Fastest",
  premium: "Premium",
};

const highlightStyleMap: Record<BusHighlight, string> = {
  budget: "bg-green-500",
  best: "bg-purple-500",
  fastest: "bg-blue-500",
  premium: "bg-orange-500",
};

export default function BusCard({
  id,
  operator,
  busType,
  from,
  to,
  departureTime,
  arrivalTime,
  duration,
  seatsAvailable,
  price,
  rating,
  amenities,
  highlight,
}: BusCardProps) {
  const router = useRouter();

  const goToDetails = () => {
    router.push(`/dashboard/book/bus/${id}`);
  };

  return (
    <div
      className={`
        relative rounded-2xl bg-white p-6 shadow-sm transition
        hover:-translate-y-1 hover:shadow-md
        ${highlight ? "ring-2 ring-orange-400" : ""}
      `}
    >
      {/* HIGHLIGHT TAG */}
      {highlight && (
        <span
          className={`
            absolute -top-3 left-6 rounded-full px-3 py-1
            text-xs font-medium text-white
            ${highlightStyleMap[highlight]}
          `}
        >
          {highlightLabelMap[highlight]}
        </span>
      )}

      {/* MAIN GRID */}
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6">
        {/* LEFT — OPERATOR */}
        <div className="flex gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
            🚌
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">
              {operator}
            </p>
            <p className="text-xs text-gray-500">
              {busType}
            </p>
          </div>
        </div>

        {/* CENTER — JOURNEY */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center text-center">
          <div>
            <p className="text-base font-semibold text-gray-900">
              {departureTime}
            </p>
            <p className="text-xs text-gray-500">{from}</p>
          </div>

          <div className="px-4 text-xs text-gray-500">
            <p>{duration}</p>
            <p>{seatsAvailable} seats</p>
          </div>

          <div>
            <p className="text-base font-semibold text-gray-900">
              {arrivalTime}
            </p>
            <p className="text-xs text-gray-500">{to}</p>
          </div>
        </div>

        {/* RIGHT — PRICE + BUTTONS */}
        <div className="flex flex-col items-end gap-2">
          {/* PRICE */}
          <div className="text-right">
            <p className="text-lg font-bold text-orange-600">
              ₹{price}
            </p>
            <p className="text-xs text-gray-500">
              per seat
            </p>
          </div>

          {/* BUTTONS */}
          <button
            type="button"
            onClick={goToDetails}
            className="
              w-[140px]
              cursor-pointer
              rounded-lg
              border border-orange-400
              px-3 py-1.5
              text-sm font-medium text-orange-500
              hover:bg-orange-50
              transition
            "
          >
            View Details
          </button>

          <button
            type="button"
            onClick={goToDetails}
            className="
              w-[140px]
              cursor-pointer
              rounded-lg
              bg-[#EF7D05]
              px-3 py-1.5
              text-sm font-medium text-white
              hover:bg-[#e07004]
              active:scale-95
              transition
            "
          >
            Book Now
          </button>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="my-4 h-px bg-gray-100" />

      {/* FOOTER */}
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {amenities.map((amenity) => (
            <span
              key={amenity.id}
              className="rounded-full border px-2 py-0.5 text-xs text-gray-600"
            >
              {amenity.label}
            </span>
          ))}
        </div>

        {rating && (
          <div className="flex items-center gap-1 text-sm text-orange-500">
            ★ {rating}
          </div>
        )}
      </div>
    </div>
  );
}
