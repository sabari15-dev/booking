"use client";

export default function Search() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      
      {/* ROW 1 — INPUTS */}
      <div className="flex flex-wrap items-end gap-4">

        {/* FROM */}
        <div className="w-[180px]">
          <label className="mb-1 block text-xs font-medium text-gray-600">
            From
          </label>
          <input
            type="text"
            placeholder="Mumbai"
            className="
              w-full
              rounded-lg
              border border-gray-200
              px-3 py-2
              text-sm
              focus:outline-none
              focus:ring-2 focus:ring-orange-200
            "
          />
        </div>

        {/* SWAP */}
        <div className="pb-1">
          <button
            type="button"
            className="
              cursor-pointer
              rounded-full
              border border-gray-200
              p-2
              text-gray-600
              hover:bg-gray-100
              transition
            "
          >
            ⇄
          </button>
        </div>

        {/* TO */}
        <div className="w-[180px]">
          <label className="mb-1 block text-xs font-medium text-gray-600">
            To
          </label>
          <input
            type="text"
            placeholder="Pune"
            className="
              w-full
              rounded-lg
              border border-gray-200
              px-3 py-2
              text-sm
              focus:outline-none
              focus:ring-2 focus:ring-orange-200
            "
          />
        </div>

        {/* DATE */}
        <div className="w-[220px]">
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Travel Date
          </label>
          <input
            type="date"
            className="
              w-full
              rounded-lg
              border border-gray-200
              px-3 py-2
              text-sm
              focus:outline-none
              focus:ring-2 focus:ring-orange-200
              cursor-pointer
            "
          />
        </div>
      </div>

      {/* ROW 2 — BUTTON */}
      <div className="mt-4">
        <button
          type="button"
          className="
            cursor-pointer
            rounded-lg
            bg-[#EF7D05]
            px-5 py-2
            text-sm font-medium text-white
            hover:bg-[#e07004]
            active:scale-95
            transition
          "
        >
          Search Buses
        </button>
      </div>

    </div>
  );
}
