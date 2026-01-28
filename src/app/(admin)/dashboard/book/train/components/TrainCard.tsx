"use client";

import Link from "next/link";
import { Train, TrainClassFare, TrainTag } from "../types";

function getLowestFare(classes: TrainClassFare[]) {
  return classes.reduce(
    (min, c) => (c.price < min ? c.price : min),
    classes[0].price
  );
}

function getLowestClass(classes: TrainClassFare[]) {
  return classes.reduce(
    (min, c) => (c.price < min.price ? c : min),
    classes[0]
  ).classCode;
}

function getClassStyle(status?: "AVL" | "RAC" | "WL") {
  switch (status) {
    case "WL":
      return "bg-red-50 text-red-600 border-red-300";
    case "RAC":
      return "bg-yellow-50 text-yellow-700 border-yellow-300";
    default:
      return "bg-green-50 text-green-700 border-green-300";
  }
}

function getTagStyle(variant: TrainTag["variant"]) {
  switch (variant) {
    case "green":
      return "bg-green-100 text-green-700";
    case "blue":
      return "bg-blue-100 text-blue-700";
    case "orange":
      return "bg-orange-100 text-orange-700";
  }
}

export default function TrainCard({ train }: { train: Train }) {
  const lowestFare = getLowestFare(train.classes);
  const lowestClass = getLowestClass(train.classes);

  return (
    <div className="bg-white rounded-2xl border border-orange-300 p-4 shadow-sm transition hover:shadow-md hover:-translate-y-0.5">
      {/* TAGS */}
      {train.tags && (
        <div className="mb-3 flex flex-wrap gap-2">
          {train.tags.map((tag: TrainTag, idx) => (
            <span
              key={idx}
              className={`rounded-full px-3 py-1 text-xs font-medium ${getTagStyle(
                tag.variant
              )}`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      )}

      {/* MAIN ROW */}
      <div className="flex items-start justify-between gap-6">
        {/* LEFT — TRAIN INFO */}
        <div className="flex w-[28%] gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
            🚆
          </div>

          <div>
            <p className="text-sm font-semibold">{train.name}</p>
            <p className="text-xs text-gray-500">{train.number}</p>

            <span className="mt-1 inline-block rounded-full bg-teal-100 px-2 py-0.5 text-[10px] text-teal-700">
              {train.type}
            </span>
          </div>
        </div>

        {/* CENTER — JOURNEY */}
        <div className="flex w-[42%] items-center justify-between text-center">
          <div>
            <p className="font-semibold">{train.departureTime}</p>
            <p className="text-xs text-gray-500">{train.from}</p>
          </div>

          <div className="text-xs text-gray-400">
            <p>{train.duration}</p>
            <p>{train.runningDays.join(", ")}</p>
          </div>

          <div>
            <p className="font-semibold">{train.arrivalTime}</p>
            <p className="text-xs text-gray-500">{train.to}</p>
          </div>
        </div>

        {/* RIGHT — PRICE & ACTIONS */}
        <div className="flex w-[22%] justify-end">
          <div className="flex h-full flex-col items-end justify-center">
            <p className="text-xl font-bold leading-none text-orange-600">
              ₹{lowestFare}
            </p>
            <p className="mb-2 text-xs text-gray-500">{lowestClass}</p>

            <div className="flex flex-col gap-2">
              <Link href={`/dashboard/book/train/${train.id}`}>
                <button className="w-[130px] cursor-pointer rounded-lg border border-orange-400 px-4 py-1.5 text-xs text-orange-600 transition hover:bg-orange-50">
                  View Details
                </button>
              </Link>

              <button className="w-[130px] cursor-pointer rounded-[10px] bg-[#EF7D05] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#d96f04] active:scale-95">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AVAILABLE CLASSES */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-medium">Available Classes</p>

        <div className="flex flex-wrap gap-3">
          {train.classes.map((cls: TrainClassFare) => (
            <div
              key={cls.classCode}
              className={`min-w-[120px] rounded-xl border px-3 py-2 text-xs ${getClassStyle(
                cls.status
              )}`}
            >
              <div className="flex justify-between font-semibold">
                <span>{cls.classCode}</span>
                <span>₹{cls.price}</span>
              </div>

              <p className="mt-1 text-[11px]">
                {cls.status ?? "Available"} {cls.availableSeats}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      {(train.rating || train.extras) && (
        <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
          {train.rating && <span>⭐ {train.rating}</span>}
          {train.extras?.map((extra, idx) => (
            <span key={idx}>{extra}</span>
          ))}
        </div>
      )}
    </div>
  );
}
