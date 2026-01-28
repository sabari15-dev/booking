"use client";

import { useFlights } from "../flight/useFlights";
import { useFlightFilters } from "../flight/useFlightFilters";
import FlightCard from "./FlightCard";

export default function FlightResults() {
  const { flights, loading } = useFlights();
  const { filters } = useFlightFilters();

  if (loading) {
    return <p className="text-sm text-gray-500">Loading flights...</p>;
  }

  const filteredFlights = flights.filter((flight) => {
    if (
      filters.airlines.length &&
      !filters.airlines.includes(flight.airline)
    ) {
      return false;
    }

    if (filters.stops.length && !filters.stops.includes(flight.stops)) {
      return false;
    }

    return true;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Available Flights
          </h3>
          <p className="text-sm text-gray-500">
            {filteredFlights.length} flights found
          </p>
        </div>

        <select className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm">
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Fastest</option>
        </select>
      </div>

      {/* Cards */}
      {filteredFlights.map((flight) => (
        <FlightCard key={flight.id} flight={flight} />
      ))}
    </div>
  );
}
