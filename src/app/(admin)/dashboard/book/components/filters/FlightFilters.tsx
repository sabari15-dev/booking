"use client";

import FilterContainer from "./FilterContainer";
import { useFlightFilters } from "../../flight/useFlightFilters";

export default function FlightFilters() {
  const { filters, toggleAirline, toggleStop, clearFilters } =
    useFlightFilters();

  return (
    <FilterContainer onClear={clearFilters}>
      {/* Airlines */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-gray-900">
          Airlines
        </h4>

        {["IndiGo", "Air India", "SpiceJet", "Vistara"].map((airline) => (
          <label
            key={airline}
            className="flex cursor-pointer items-center gap-3"
          >
            <input
              type="checkbox"
              checked={filters.airlines.includes(airline)}
              onChange={() => toggleAirline(airline)}
              className="h-4 w-4 text-orange-500"
            />
            <span className="text-sm text-gray-700">{airline}</span>
          </label>
        ))}
      </div>

      {/* Stops */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-gray-900">
          Stops
        </h4>

        {[0, 1, 2].map((stop) => (
          <label
            key={stop}
            className="flex cursor-pointer items-center gap-3"
          >
            <input
              type="checkbox"
              checked={filters.stops.includes(stop)}
              onChange={() => toggleStop(stop)}
              className="h-4 w-4 text-orange-500"
            />
            <span className="text-sm text-gray-700">
              {stop === 0 ? "Non-stop" : `${stop} Stop`}
            </span>
          </label>
        ))}
      </div>
    </FilterContainer>
  );
}
