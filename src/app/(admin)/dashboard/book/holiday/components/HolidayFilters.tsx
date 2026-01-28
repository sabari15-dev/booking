"use client";

import { useState } from "react";

export default function HolidayFilters() {
  const MIN = 20000;
  const MAX = 200000;

  const [minPrice, setMinPrice] = useState(MIN);
  const [maxPrice, setMaxPrice] = useState(MAX);

  return (
    <aside className="w-[280px] shrink-0 self-start h-fit rounded-xl border border-slate-200 bg-white p-4 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Filters</h3>
        <button className="cursor-pointer text-xs font-medium text-[#EF7D05] hover:underline">
          Clear All
        </button>
      </div>

      {/* PRICE RANGE */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-700">Package Price</p>

        <div className="relative h-7 flex items-center">
          <div className="absolute h-2.5 w-full rounded-full bg-slate-200" />

          <div
            className="absolute h-2.5 rounded-full bg-[#EF7D05]"
            style={{
              left: `${((minPrice - MIN) / (MAX - MIN)) * 100}%`,
              right: `${100 - ((maxPrice - MIN) / (MAX - MIN)) * 100}%`,
            }}
          />

          <input
            type="range"
            min={MIN}
            max={MAX}
            step={5000}
            value={minPrice}
            onChange={(e) =>
              setMinPrice(Math.min(Number(e.target.value), maxPrice - 5000))
            }
            className="absolute w-full appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-slate-300 [&::-webkit-slider-thumb]:shadow"
          />

          <input
            type="range"
            min={MIN}
            max={MAX}
            step={5000}
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(Math.max(Number(e.target.value), minPrice + 5000))
            }
            className="absolute w-full appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-slate-300 [&::-webkit-slider-thumb]:shadow"
          />
        </div>

        <div className="flex justify-between text-xs text-slate-600">
          <span>₹{minPrice.toLocaleString("en-IN")}</span>
          <span>₹{maxPrice.toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* DESTINATION */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Destination</p>

        {["Dubai", "Singapore", "Thailand", "Bali", "Europe", "Maldives", "Malaysia"].map(
          (place) => (
            <label
              key={place}
              className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 hover:text-slate-900"
            >
              <input type="checkbox" className="cursor-pointer accent-[#EF7D05]" />
              {place}
            </label>
          )
        )}
      </div>

      {/* DURATION */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Duration</p>

        {["3–4 Days", "5–6 Days", "7–9 Days", "10+ Days"].map((d) => (
          <label
            key={d}
            className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 hover:text-slate-900"
          >
            <input type="checkbox" className="cursor-pointer accent-[#EF7D05]" />
            {d}
          </label>
        ))}
      </div>

      {/* PACKAGE THEME */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Package Theme</p>

        {["Business", "Leisure", "Business & Leisure", "Adventure", "Wellness"].map(
          (theme) => (
            <label
              key={theme}
              className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 hover:text-slate-900"
            >
              <input type="checkbox" className="cursor-pointer accent-[#EF7D05]" />
              {theme}
            </label>
          )
        )}
      </div>
    </aside>
  );
}
