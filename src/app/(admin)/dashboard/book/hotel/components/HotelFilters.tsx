"use client";

import { useState } from "react";

export default function FiltersSidebar() {
  const MIN = 2000;
  const MAX = 20000;

  const [minPrice, setMinPrice] = useState(MIN);
  const [maxPrice, setMaxPrice] = useState(MAX);

  return (
    <aside className="w-[280px] rounded-xl border border-slate-200 bg-white p-4 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Filters</h3>
        <button className="text-xs font-medium text-orange-500 hover:underline">
          Clear All
        </button>
      </div>

      {/* PRICE RANGE */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-700">Price per Night</p>

        {/* PRICE BAR */}
        <div className="relative h-7 flex items-center">
          {/* BACKGROUND TRACK */}
          <div className="absolute h-2.5 w-full rounded-full bg-slate-200" />

          {/* ACTIVE RANGE */}
          <div
            className="absolute h-2.5 rounded-full bg-[#FF8C00]"
            style={{
              left: `${((minPrice - MIN) / (MAX - MIN)) * 100}%`,
              right: `${100 - ((maxPrice - MIN) / (MAX - MIN)) * 100}%`,
            }}
          />

          {/* MIN THUMB */}
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={500}
            value={minPrice}
            onChange={(e) =>
              setMinPrice(Math.min(Number(e.target.value), maxPrice - 500))
            }
            className="absolute w-full appearance-none bg-transparent pointer-events-auto cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:border-3
              [&::-webkit-slider-thumb]:border-slate-300
              [&::-webkit-slider-thumb]:shadow
              [&::-moz-range-thumb]:h-5
              [&::-moz-range-thumb]:w-5
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white
              [&::-moz-range-thumb]:border-3
              [&::-moz-range-thumb]:border-slate-300
              [&::-moz-range-thumb]:shadow"
          />

          {/* MAX THUMB */}
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={500}
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(Math.max(Number(e.target.value), minPrice + 500))
            }
            className="absolute w-full appearance-none bg-transparent pointer-events-auto cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:border-3
              [&::-webkit-slider-thumb]:border-slate-300
              [&::-webkit-slider-thumb]:shadow
              [&::-moz-range-thumb]:h-5
              [&::-moz-range-thumb]:w-5
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white
              [&::-moz-range-thumb]:border-3
              [&::-moz-range-thumb]:border-slate-300
              [&::-moz-range-thumb]:shadow"
          />
        </div>

        {/* PRICE LABELS */}
        <div className="flex justify-between text-xs text-slate-600">
          <span>₹{minPrice.toLocaleString()}</span>
          <span>₹{maxPrice.toLocaleString()}</span>
        </div>
      </div>

      {/* STAR RATING */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Star Rating</p>

        {[5, 4, 3, 2].map((star) => (
          <label key={star} className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" className="accent-orange-500" />
            <span>{star} Star</span>
            <span className="text-orange-400">★</span>
          </label>
        ))}
      </div>

      {/* AMENITIES */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Amenities</p>

        {["Wifi", "Pool", "Gym", "Restaurant", "Parking", "Spa", "Breakfast"].map(
          (item) => (
            <label key={item} className="flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" className="accent-orange-500" />
              {item}
            </label>
          )
        )}
      </div>

      {/* PROPERTY TYPE */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Property Type</p>

        {["5 Star Hotel", "4 Star Hotel", "3 Star Hotel", "Budget Hotel"].map(
          (type) => (
            <label key={type} className="flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" className="accent-orange-500" />
              {type}
            </label>
          )
        )}
      </div>
    </aside>
  );
}
