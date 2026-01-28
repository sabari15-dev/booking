"use client";

import { useState } from "react";

export default function InsuranceFilters() {
  const MIN = 500;
  const MAX = 10000;

  const [minPrice, setMinPrice] = useState(MIN);
  const [maxPrice, setMaxPrice] = useState(MAX);

  return (
    <aside className="w-[280px] shrink-0 self-start h-fit rounded-xl border border-slate-200 bg-white p-4 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Filters</h3>
        <button className="text-xs font-medium text-[#EF7D05] hover:underline">
          Clear All
        </button>
      </div>

      {/* PREMIUM RANGE */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-700">Premium Amount</p>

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

        {/* LABELS */}
        <div className="flex justify-between text-xs text-slate-600">
          <span>₹{minPrice}</span>
          <span>₹{maxPrice}</span>
        </div>
      </div>

      {/* COVERAGE AMOUNT */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Coverage Amount</p>

        {[
          "₹25,00,000",
          "₹30,00,000",
          "₹50,00,000",
          "₹1,00,00,000",
        ].map((amount) => (
          <label
            key={amount}
            className="flex items-center gap-2 text-sm text-slate-700"
          >
            <input type="checkbox" className="accent-[#EF7D05]" />
            {amount}
          </label>
        ))}
      </div>

      {/* PLAN TYPE */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Plan Type</p>

        {["Basic", "Standard", "Comprehensive", "Premium"].map((plan) => (
          <label
            key={plan}
            className="flex items-center gap-2 text-sm text-slate-700"
          >
            <input type="checkbox" className="accent-[#EF7D05]" />
            {plan}
          </label>
        ))}
      </div>

      {/* BENEFITS */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-slate-700">Benefits Required</p>

        {[
          "Medical Emergency",
          "Trip Cancellation",
          "Baggage Loss",
          "Flight Delay",
          "Adventure Sports",
          "Pre-existing Conditions",
        ].map((benefit) => (
          <label
            key={benefit}
            className="flex items-center gap-2 text-sm text-slate-700"
          >
            <input type="checkbox" className="accent-[#EF7D05]" />
            {benefit}
          </label>
        ))}
      </div>
    </aside>
  );
}
