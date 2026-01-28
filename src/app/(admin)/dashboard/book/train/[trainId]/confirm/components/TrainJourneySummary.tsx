"use client";

import type { Train } from "../../../types";

interface Props {
  train: Train;
}

export default function TrainJourneySummary({ train }: Props) {
  const primaryClass = train.classes[0];

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white shadow-sm p-6 space-y-6">

      {/* ===== TOP HEADER ===== */}
      <div className="flex items-center gap-4">
        {/* ICON */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF2FF]">
          <img
            src="/icons/train.svg"
            alt="train"
            className="h-5 w-5"
          />
        </div>

        {/* TRAIN INFO */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-[#101828]">
            {train.name}
          </h3>
          <p className="text-sm text-[#4A5565]">
            {train.number} • {primaryClass.classCode}
          </p>
        </div>

        {/* RATING (optional) */}
        {"rating" in train && train.rating && (
          <div className="flex items-center gap-1 text-sm font-semibold">
            ⭐ {train.rating}
          </div>
        )}
      </div>

      {/* ===== JOURNEY TIMELINE ===== */}
      <div className="grid grid-cols-3 items-center gap-4">
        {/* FROM */}
        <div>
          <p className="text-3xl font-bold text-[#101828]">
            {train.departureTime}
          </p>
          <p className="text-lg text-[#101828]">
            {train.from}
          </p>
          <p className="text-sm text-[#6A7282]">Platform —</p>
        </div>

        {/* CENTER */}
        <div className="text-center space-y-2">
          <p className="text-sm text-[#4A5565]">
            {train.duration}
          </p>

          <div className="relative h-px bg-[#D1D5DB]">
            <span className="absolute left-1/2 -translate-x-1/2 -top-2 rounded-full bg-[#EEF2FF] px-3 py-0.5 text-xs font-semibold text-[#6366F1]">
              {train.type}
            </span>
          </div>
        </div>

        {/* TO */}
        <div className="text-right">
          <p className="text-3xl font-bold text-[#101828]">
            {train.arrivalTime}
          </p>
          <p className="text-lg text-[#101828]">
            {train.to}
          </p>
          <p className="text-sm text-[#6A7282]">Platform —</p>
        </div>
      </div>

      {/* ===== DIVIDER ===== */}
      <div className="h-px bg-[#E5E7EB]" />

      {/* ===== META DETAILS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
        <div>
          <p className="text-[#6A7282]">Class</p>
          <p className="font-semibold text-[#101828]">
            {primaryClass.classCode}
          </p>
        </div>

        <div>
          <p className="text-[#6A7282]">Quota</p>
          <p className="font-semibold text-[#101828]">General</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Travel Date</p>
          <p className="font-semibold text-[#101828]">
            Nov 2, 2025
          </p>
        </div>
      </div>

    </div>
  );
}
