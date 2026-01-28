"use client";

import { useRouter } from "next/navigation";
import { HotelBooking } from "../../types";

import BackButton from "../../../../../../components/BackButton";

/* SHARED */
import SelectedEmployees from "./components/SelectedEmployees";
import FareSummary from "./components/FareSummary";
import ImportantInfo from "./components/ImportantInfo";
import CancellationPolicy from "./components/CancellationPolicy";

/* CONFIRM */
import HotelConfirmHeader from "./components/HotelConfirmHeader";
import HotelSummaryCard from "./components/HotelSummaryCard";
import HotelAmenities from "./components/HotelAmenities";
import WhyBookThisHotel from "./components/WhyBookThisHotel";
import InstantConfirmationNote from "./components/InstantConfirmationNote";

import AdminBookingFlow from "../../../components/AdminBookingFlow";
export default function HotelConfirmClient({
  booking,
}: {
  booking: HotelBooking;
}) {
  const router = useRouter();

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
    <BackButton />

    <AdminBookingFlow currentStep={3} />

    <HotelConfirmHeader
        hotelName={booking.hotel.name}
        dateLabel="November 5th, 2025"
        totalFare={booking.totalFare}
        employeesCount={booking.employees.length}
    />


      {/* GRID */}
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT */}
        <div className="col-span-8 space-y-6">
          <HotelSummaryCard booking={booking} />
          <HotelAmenities />
          <ImportantInfo />
          <CancellationPolicy />
        </div>

        {/* RIGHT */}
        <div className="col-span-4 space-y-6">
          <SelectedEmployees employees={booking.employees} />

          <FareSummary
            baseFare={booking.totalFare}
            taxes={booking.taxes}
            employeesCount={booking.employees.length}
            onConfirm={() =>
                router.push(
                `/dashboard/book/hotel/${booking.hotel.id}/success`
                )
            }
            />

          <WhyBookThisHotel />
          
            <InstantConfirmationNote />
        </div>
      </div>
    </div>
  );
}
