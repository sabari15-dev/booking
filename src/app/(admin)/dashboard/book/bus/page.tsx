"use client";

import dynamic from "next/dynamic";
import { useBuses } from "./useBuses";

/**
 * CLIENT-ONLY COMPONENTS
 * (SSR unsafe due to inputs, sliders, buttons, dynamic classes)
 */
const Search = dynamic(() => import("./components/BusSearch"), {
  ssr: false,
});

const BusFilter = dynamic(() => import("./components/BusFilters"), {
  ssr: false,
});

const BusCard = dynamic(() => import("./components/BusCard"), {
  ssr: false,
});

export default function BusPage() {
  const { buses, isLoading } = useBuses();

  if (isLoading) {
    return <div>Loading buses...</div>;
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Bus Booking
        </h1>
        <p className="text-sm text-gray-600">
          Book bus tickets for your journey
        </p>
      </div>

      {/* SEARCH */}
      <Search />

      {/* CONTENT */}
      <div className="flex items-start gap-6">
        {/* FILTERS */}
        <BusFilter />

        {/* RESULTS */}
        <div className="flex-1 space-y-4">
          {buses.map((bus) => (
            <BusCard key={bus.id} {...bus} />
          ))}
        </div>
      </div>
    </div>
  );
}
