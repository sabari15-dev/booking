"use client";

export default function InsuranceSearchBar() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="grid grid-cols-4 gap-4">
        <input
          placeholder="Country/Region"
          className="rounded-lg border px-3 py-2 text-sm"
        />

        <select className="rounded-lg border px-3 py-2 text-sm">
          <option>7 Days</option>
          <option>14 Days</option>
          <option>30 Days</option>
        </select>

        <select className="rounded-lg border px-3 py-2 text-sm">
          <option>1 Person</option>
          <option>2 Persons</option>
          <option>Family</option>
        </select>

        <input
          type="date"
          className="rounded-lg border px-3 py-2 text-sm"
        />
      </div>

      <button className="mt-4 rounded-lg bg-[#EF7D05] px-5 py-2 text-sm font-medium text-white">
        Get Insurance Quotes
      </button>
    </div>
  );
}
