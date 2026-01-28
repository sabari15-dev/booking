"use client";

import { useState } from "react";
import { FlightFiltersState } from "./filterTypes";

const DEFAULT_FILTERS: FlightFiltersState = {
  priceRange: [0, 50000],
  airlines: [],
  stops: [],
  departureSlots: [],
};

export function useFlightFilters() {
  const [filters, setFilters] = useState<FlightFiltersState>(DEFAULT_FILTERS);

  function toggleAirline(airline: string) {
    setFilters((prev) => ({
      ...prev,
      airlines: prev.airlines.includes(airline)
        ? prev.airlines.filter((a) => a !== airline)
        : [...prev.airlines, airline],
    }));
  }

  function toggleStop(stop: number) {
    setFilters((prev) => ({
      ...prev,
      stops: prev.stops.includes(stop)
        ? prev.stops.filter((s) => s !== stop)
        : [...prev.stops, stop],
    }));
  }

  function clearFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  return {
    filters,
    setFilters,
    toggleAirline,
    toggleStop,
    clearFilters,
  };
}
