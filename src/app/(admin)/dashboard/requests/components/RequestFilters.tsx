"use client";

import SearchIcon from "../../../../../icons/SearchIcon";
import ChevronDownIcon from "../../../../../icons/ChevronDown";

export default function RequestFilters() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-[#E4E7EC] bg-white px-4 py-3 shadow-sm">

      {/* Search Box */}
      <div className="flex items-center flex-1 border border-[#E4E7EC] rounded-lg px-3 py-2 gap-2">
        <SearchIcon className="w-4 h-4 text-[#64748B]" />
        <input
          type="text"
          placeholder="Search by request ID, employee name, or destination..."
          className="flex-1 text-sm text-[#64748B] focus:outline-none placeholder:text-[#64748B]"
        />
      </div>

      {/* Filter 1 */}
      <div className="flex items-center border border-[#E4E7EC] rounded-lg px-3 py-2 gap-2 text-sm text-[#0F172A] cursor-pointer">
        All Types
        <ChevronDownIcon className="w-4 h-4 opacity-50" />
      </div>

      {/* Filter 2 */}
      <div className="flex items-center border border-[#E4E7EC] rounded-lg px-3 py-2 gap-2 text-sm text-[#0F172A] cursor-pointer">
        Pending
        <ChevronDownIcon className="w-4 h-4 opacity-50" />
      </div>

    </div>
  );
}
