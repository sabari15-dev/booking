"use client";

import { useState } from "react";

export default function FiltersSidebar() {
  const MIN = 300;
  const MAX = 3000;

  const [minPrice, setMinPrice] = useState(MIN);
  const [maxPrice, setMaxPrice] = useState(MAX);

  return (
    <aside className="w-[260px] rounded-2xl bg-white p-4 shadow-sm space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Filters</h3>
        <button
          className="text-xs font-medium text-orange-500 hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* PRICE RANGE */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-700">Price Range</p>

        {/* SLIDER */}
        <div className="relative h-7 flex items-center">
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
            className="absolute w-full appearance-none bg-transparent cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:border-2
              [&::-webkit-slider-thumb]:border-slate-300
              [&::-webkit-slider-thumb]:shadow"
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
            className="absolute w-full appearance-none bg-transparent cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:border-2
              [&::-webkit-slider-thumb]:border-slate-300
              [&::-webkit-slider-thumb]:shadow"
          />
        </div>

        {/* VALUES */}
        <div className="flex justify-between text-xs text-slate-600">
          <span>₹{minPrice}</span>
          <span>₹{maxPrice}</span>
        </div>
      </div>

      {/* BUS TYPE */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Bus Type</p>

        {[
          "AC Sleeper",
          "AC Semi-Sleeper",
          "Non-AC Seater",
          "Volvo AC",
          "Luxury Sleeper",
        ].map((type) => (
          <label
            key={type}
            className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
          >
            <input type="checkbox" className="accent-orange-500 cursor-pointer" />
            {type}
          </label>
        ))}
      </div>

      {/* AMENITIES */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Amenities</p>

        {[
          "AC",
          "Wifi",
          "Charging Point",
          "Entertainment",
          "Water Bottle",
          "Blanket",
        ].map((item) => (
          <label
            key={item}
            className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
          >
            <input type="checkbox" className="accent-orange-500 cursor-pointer" />
            {item}
          </label>
        ))}
      </div>

      {/* BOARDING POINTS */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Boarding Points</p>

        {["Dadar", "Borivali", "Thane", "Kalyan", "Mulund"].map((place) => (
          <label
            key={place}
            className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
          >
            <input type="checkbox" className="accent-orange-500 cursor-pointer" />
            {place}
          </label>
        ))}
      </div>

    </aside>
  );
}
