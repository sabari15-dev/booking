"use client";

import AdminBookingFlow from "../components/AdminBookingFlow";
import BookingLayoutShell from "../components/BookingLayoutShell";
import FlightFilters from "../components/filters/FlightFilters";
import FlightResults from "../components/FlightResults";
import FlightSearchBar from "../components/FlightSearchBar";

export default function FlightBookingPage() {
  return (
    <>
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-semibold text-gray-900">
          Flight Booking
        </h1>
        <p className="text-sm text-gray-500">
          Search and book flights for your business trip
        </p>
      </div>

      {/* Stepper */}
      <AdminBookingFlow currentStep={2} />

      {/* Search Bar */}
      <FlightSearchBar />

      {/* Results */}
        <BookingLayoutShell
        filters={<FlightFilters />}
        results={<FlightResults />}
        />
    </>
  );
}
