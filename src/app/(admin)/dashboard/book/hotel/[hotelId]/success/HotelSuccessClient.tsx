"use client";

import HotelSuccessHeader from "./components/HotelSuccessHeader";

/* LEFT */
import HotelBookingHeaderCard from "./components/HotelBookingHeaderCard";
import HotelStayDetails from "./components/HotelStayDetails";
import GuestDetails from "./components/GuestDetails";
import ImportantInfo from "./components/ImportantInfo";
import CancellationPolicy from "./components/CancellationPolicy";

/* RIGHT */
import HotelPriceBreakdown from "./components/HotelPriceBreakdown";
import BookingInformation from "./components/BookingInformation";
import NeedHelp from "./components/NeedHelp";

export default function HotelSuccessClient() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      {/* PAGE HEADER */}
      <HotelSuccessHeader bookingId="BK001235" />

      {/* CONTENT */}
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <HotelBookingHeaderCard />

          <HotelStayDetails />

          <GuestDetails />

          <ImportantInfo
            items={[
              "Check-in time: 2:00 PM | Check-out time: 11:00 AM",
              "Valid government-issued photo ID required at check-in",
              "Breakfast timing: 7:00 AM – 10:30 AM",
            ]}
          />

          <CancellationPolicy
            items={[
              "Free cancellation up to 24 hours before check-in",
              "50% refund between 24–12 hours",
              "No refund below 12 hours",
            ]}
          />
        </div>

        {/* RIGHT */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <HotelPriceBreakdown />

          <BookingInformation />

          <NeedHelp />
        </div>
      </div>
    </div>
  );
}
