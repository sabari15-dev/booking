"use client";

export default function HolidaySearchBar() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-sm">
      {/* FIELDS */}
      <div className="grid grid-cols-4 gap-6">
        {/* Destination */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Destination
          </label>
          <input
            placeholder="Where to?"
            className="h-11 rounded-lg border border-slate-200 px-3 text-sm text-slate-900 placeholder:text-slate-400 transition hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#EF7D05]"
          />
        </div>

        {/* Duration */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Duration
          </label>
          <select
            className="h-11 cursor-pointer rounded-lg border border-slate-200 px-3 text-sm text-slate-900 transition hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#EF7D05]"
          >
            <option>5–6 Days</option>
            <option>3–4 Days</option>
            <option>7–9 Days</option>
            <option>10+ Days</option>
          </select>
        </div>

        {/* Travelers */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Travelers
          </label>
          <select
            className="h-11 cursor-pointer rounded-lg border border-slate-200 px-3 text-sm text-slate-900 transition hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#EF7D05]"
          >
            <option>2 People</option>
            <option>1 Person</option>
            <option>3–5 People</option>
            <option>Group (6+)</option>
          </select>
        </div>

        {/* Travel Date */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Travel Date
          </label>
          <input
            type="date"
            suppressHydrationWarning
            className="h-11 cursor-pointer rounded-lg border border-slate-200 px-3 text-sm text-slate-900 transition hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#EF7D05]"
          />
        </div>
      </div>

      {/* BUTTON */}
      <div className="mt-5">
        <button
          className="h-10 cursor-pointer rounded-lg bg-[#EF7D05] px-6 text-sm font-medium text-white transition-all hover:bg-[#e06f00] hover:shadow-md active:scale-[0.98]"
        >
          Search Packages
        </button>
      </div>
    </div>
  );
}
