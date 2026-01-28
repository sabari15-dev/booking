"use client";

import { useState } from "react";

export default function VisaFilters() {
  const countries = [
    "United States",
    "United Kingdom",
    "Schengen",
    "Singapore",
    "Australia",
    "Canada",
    "UAE",
  ];

  const processingTimes = [
    { label: "Express (3–5 days)", value: "express" },
    { label: "Standard (7–15 days)", value: "standard" },
    { label: "Regular (16–30 days)", value: "regular" },
  ];

  const visaTypes = [
    "Business Visa",
    "Tourist Visa",
    "Conference Visa",
    "Transit Visa",
  ];

  /* ===== PRICE RANGE STATE ===== */
  const MIN = 5000;
  const MAX = 50000;

  const [minPrice, setMinPrice] = useState(MIN);
  const [maxPrice, setMaxPrice] = useState(MAX);

  return (
    <div className="self-start rounded-xl bg-white p-4 shadow-sm">
      <p className="mb-4 text-sm font-semibold text-gray-900">Filters</p>

      <div className="space-y-6 text-sm">
        {/* ================= PRICE RANGE (EXACT) ================= */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-900">Price Range</p>

          {/* Slider */}
          <div className="relative flex h-7 items-center">
            {/* Background Track */}
            <div className="absolute h-2.5 w-full rounded-full bg-slate-200" />

            {/* Active Range */}
            <div
              className="absolute h-2.5 rounded-full bg-[#EF7D05]"
              style={{
                left: `${((minPrice - MIN) / (MAX - MIN)) * 100}%`,
                right: `${
                  100 - ((maxPrice - MIN) / (MAX - MIN)) * 100
                }%`,
              }}
            />

            {/* Min Thumb */}
            <input
              type="range"
              min={MIN}
              max={MAX}
              step={500}
              value={minPrice}
              onChange={(e) =>
                setMinPrice(
                  Math.min(Number(e.target.value), maxPrice - 500)
                )
              }
              className="
                absolute w-full appearance-none bg-transparent
                pointer-events-auto cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:h-5
                [&::-webkit-slider-thumb]:w-5
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-white
                [&::-webkit-slider-thumb]:border-2
                [&::-webkit-slider-thumb]:border-slate-300
                [&::-webkit-slider-thumb]:shadow
                [&::-moz-range-thumb]:h-5
                [&::-moz-range-thumb]:w-5
                [&::-moz-range-thumb]:rounded-full
                [&::-moz-range-thumb]:bg-white
                [&::-moz-range-thumb]:border-2
                [&::-moz-range-thumb]:border-slate-300
                [&::-moz-range-thumb]:shadow
              "
            />

            {/* Max Thumb */}
            <input
              type="range"
              min={MIN}
              max={MAX}
              step={500}
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(
                  Math.max(Number(e.target.value), minPrice + 500)
                )
              }
              className="
                absolute w-full appearance-none bg-transparent
                pointer-events-auto cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:h-5
                [&::-webkit-slider-thumb]:w-5
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-white
                [&::-webkit-slider-thumb]:border-2
                [&::-webkit-slider-thumb]:border-slate-300
                [&::-webkit-slider-thumb]:shadow
                [&::-moz-range-thumb]:h-5
                [&::-moz-range-thumb]:w-5
                [&::-moz-range-thumb]:rounded-full
                [&::-moz-range-thumb]:bg-white
                [&::-moz-range-thumb]:border-2
                [&::-moz-range-thumb]:border-slate-300
                [&::-moz-range-thumb]:shadow
              "
            />
          </div>

          {/* Labels */}
          <div className="flex justify-between text-xs text-gray-500">
            <span>₹{minPrice.toLocaleString()}</span>
            <span>₹{maxPrice.toLocaleString()}</span>
          </div>
        </div>

        {/* ================= COUNTRY ================= */}
        <div>
          <p className="mb-3 font-medium text-gray-900">Country</p>
          <div className="space-y-3">
            {countries.map((country) => (
              <label key={country} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 cursor-pointer accent-orange-500"
                />
                <span className="text-gray-700">{country}</span>
              </label>
            ))}
          </div>
        </div>

        {/* ================= PROCESSING TIME ================= */}
        <div>
          <p className="mb-3 font-medium text-gray-900">Processing Time</p>
          <div className="space-y-3">
            {processingTimes.map((item) => (
              <label key={item.value} className="flex items-center gap-3">
                <input
                  type="radio"
                  name="processing-time"
                  className="h-4 w-4 cursor-pointer accent-orange-500"
                />
                <span className="text-gray-700">{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* ================= VISA TYPE ================= */}
        <div>
          <p className="mb-3 font-medium text-gray-900">Visa Type</p>
          <div className="space-y-3">
            {visaTypes.map((type) => (
              <label key={type} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 cursor-pointer accent-orange-500"
                />
                <span className="text-gray-700">{type}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
