"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

import HolidaySearchBar from "./components/HolidaySearchBar";
import HolidayFilters from "./components/HolidayFilters";
import HolidayPackageCard from "./components/HolidayPackageCard";
import { mockPackages } from "./data/mockPackages";

export default function HolidayPackagesPage() {
    const router = useRouter();

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6 flex items-center gap-2">
      <button
        type="button"
        onClick={() => router.back()}
        className="mt-1 cursor-pointer hover:opacity-80 active:scale-95 transition"
      >
        <Image
          src="/icons/backArrow-icon.svg"
          alt="Back"
          width={18}
          height={18}
        />
      </button>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Holiday Packages
          </h1>
          <p className="text-sm text-gray-500">
            Explore curated travel packages for corporate trips
          </p>
        </div>
      </div>

      {/* Search */}
      <HolidaySearchBar />

      {/* Content */}
      <div className="mt-6 grid grid-cols-12 gap-6">
        {/* Filters */}
        <div className="col-span-3">
          <HolidayFilters />
        </div>

        {/* Packages */}
        <div className="col-span-9 space-y-4">
          {mockPackages.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              No holiday packages found
            </div>
          ) : (
            mockPackages.map((pkg) => (
              <HolidayPackageCard key={pkg.id} pkg={pkg} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
