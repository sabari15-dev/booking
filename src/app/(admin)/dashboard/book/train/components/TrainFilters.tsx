"use client";

import { useState } from "react";

export default function FiltersSidebar() {
  const MIN = 500;
  const MAX = 5000;

  const [minPrice, setMinPrice] = useState(MIN);
  const [maxPrice, setMaxPrice] = useState(MAX);

  return (
    <aside className="w-[280px] space-y-6 rounded-xl border border-slate-200 bg-white p-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Filters</h3>
        <button className="text-xs font-medium text-[#EF7D05] hover:underline">
          Clear All
        </button>
      </div>

      {/* PRICE RANGE */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-700">Price Range</p>

        {/* SLIDER */}
        <div className="relative flex h-7 items-center">
          {/* TRACK */}
          <div className="absolute h-2.5 w-full rounded-full bg-slate-200" />

          {/* ACTIVE RANGE */}
          <div
            className="absolute h-2.5 rounded-full bg-[#EF7D05]"
            style={{
              left: `${((minPrice - MIN) / (MAX - MIN)) * 100}%`,
              right: `${100 - ((maxPrice - MIN) / (MAX - MIN)) * 100}%`,
            }}
          />

          {/* MIN */}
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={100}
            value={minPrice}
            onChange={(e) =>
              setMinPrice(Math.min(Number(e.target.value), maxPrice - 100))
            }
            className="absolute w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-slate-300 [&::-webkit-slider-thumb]:shadow"
          />

          {/* MAX */}
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={100}
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(Math.max(Number(e.target.value), minPrice + 100))
            }
            className="absolute w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-slate-300 [&::-webkit-slider-thumb]:shadow"
          />
        </div>

        {/* PRICE LABELS */}
        <div className="flex justify-between text-xs text-slate-600">
          <span>₹{minPrice}</span>
          <span>₹{maxPrice}</span>
        </div>
      </div>

      {/* TRAIN TYPE */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Train Type</p>

        {["Rajdhani", "Duronto", "Superfast", "Mail/Express"].map((type) => (
          <label
            key={type}
            className="flex items-center gap-2 text-sm text-slate-700"
          >
            <input type="checkbox" className="accent-[#EF7D05]" />
            {type}
          </label>
        ))}
      </div>

      {/* CLASS */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Class</p>

        {["AC 1 Tier", "AC 2 Tier", "AC 3 Tier", "Sleeper", "General"].map(
          (cls) => (
            <label
              key={cls}
              className="flex items-center gap-2 text-sm text-slate-700"
            >
              <input type="checkbox" className="accent-[#EF7D05]" />
              {cls}
            </label>
          )
        )}
      </div>

      {/* QUOTA */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Quota</p>

        {["General", "Ladies", "Senior Citizen", "Tatkal"].map((quota) => (
          <label
            key={quota}
            className="flex items-center gap-2 text-sm text-slate-700"
          >
            <input type="checkbox" className="accent-[#EF7D05]" />
            {quota}
          </label>
        ))}
      </div>
    </aside>
  );
}
