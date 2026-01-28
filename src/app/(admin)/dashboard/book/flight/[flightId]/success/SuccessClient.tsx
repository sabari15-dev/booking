"use client";

import { Flight } from "../../../flight/types";

import BookingHeaderCard from "./components/BookingHeaderCard";
import JourneyDetails from "./components/JourneyDetails";
import PassengerDetails from "./components/PassengerDetails";
import PriceBreakdown from "./components/PriceBreakdown";
import BookingInformation from "./components/BookingInformation";
import NeedHelp from "./components/NeedHelp";

// ✅ reused flight components
import ImportantInfo from "../components/ImportantInfo";
import CancellationPolicy from "../components/CancellationPolicy";

export default function SuccessClient({ flight }: { flight: Flight }) {
  /* TEMP price split – same logic as Confirm */
  const baseFare = Math.round(flight.price * 0.8);
  const taxes = Math.round(flight.price * 0.15);
  const seatFee = flight.price - baseFare - taxes;

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-12 gap-6">
      {/* ================= LEFT ================= */}
      <div className="col-span-8 space-y-6">
        <BookingHeaderCard flight={flight} />

        <JourneyDetails flight={flight} seat="12A" />

        <PassengerDetails
          passenger={{
            name: "Rajesh Kumar",
            email: "rajesh.kumar@company.com",
            phone: "+91 98765 43210",
            idType: "Aadhaar",
            idNumber: "XXXX XXXX 1234",
            ageGender: "34 yrs, Male",
          }}
        />

        {/* ✅ BELOW PASSENGER DETAILS */}
        <ImportantInfo />
        <CancellationPolicy />
      </div>

      {/* ================= RIGHT ================= */}
      <div className="col-span-4 space-y-6">
        <PriceBreakdown
          baseFare={baseFare}
          taxes={taxes}
          seatFee={seatFee}
          total={flight.price}
          paymentMethod="Corporate Card"
          paymentStatus="Paid"
        />

        <BookingInformation />
        <NeedHelp />
      </div>
    </div>
  );
}
