"use client";

import AdminBookingFlow from "../components/AdminBookingFlow";
import BookingLayoutShell from "../components/BookingLayoutShell";
import HotelFilters from "./components/HotelFilters";
import HotelResults from "./components/HotelResults";
import HotelSearchBar from "./components/HotelSearchBar";

export default function HotelBookingPage() {
  return (
    <>
      <div className="mb-4">
        <h1 className="text-2xl font-semibold text-gray-900">
          Hotel Booking
        </h1>
        <p className="text-sm text-gray-500">
          Find and book accommodations for your business trip
        </p>
      </div>

      <AdminBookingFlow currentStep={2} />

      <HotelSearchBar />

      <BookingLayoutShell
        filters={<HotelFilters />}
        results={<HotelResults />}
      />
    </>
  );
}
