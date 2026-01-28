"use client";

import { Bus } from "../../types";

/* HEADER */
import BusSuccessHeader from "./components/BusSuccessHeader";

/* LEFT */
import BusBookingHeaderCard from "./components/BusBookingHeaderCard";
import BusJourneyDetails from "./components/BusJourneyDetails";
import PassengerDetails from "../../../flight/[flightId]/success/components/PassengerDetails";
import ImportantInfo from "../components/ImportantInfo";
import CancellationPolicy from "../components/CancellationPolicy";

/* RIGHT */
import BusPriceBreakdown from "./components/BusPriceBreakdown";
import BookingInformation from "../../../flight/[flightId]/success/components/BookingInformation";
import NeedHelp from "../../../flight/[flightId]/success/components/NeedHelp";

export default function BusSuccessClient({ bus }: { bus: Bus }) {
  const baseFare = Math.round(bus.price * 0.85);
  const taxes = bus.price - baseFare;

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">

      {/* ===== PAGE HEADER (FULL WIDTH) ===== */}
      <BusSuccessHeader bookingId="BK001237" />

      {/* ===== CONTENT GRID ===== */}
      <div className="grid grid-cols-12 gap-6">

        {/* LEFT COLUMN */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <BusBookingHeaderCard bus={bus} />

          <BusJourneyDetails bus={bus} seat="Lower Berth" />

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

          <ImportantInfo
            items={[
              "Report at boarding point 15 minutes before departure",
              "Valid government-issued photo ID is mandatory",
            ]}
          />

          <CancellationPolicy
            items={[
              "Free cancellation up to 24 hours before departure",
              "50% refund between 24–12 hours",
              "No refund below 3 hours",
            ]}
          />
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <BusPriceBreakdown
            baseFare={baseFare}
            taxes={taxes}
            serviceFee={0}
            total={bus.price}
            paymentMethod="Corporate Card"
            paymentStatus="Paid"
          />

          <BookingInformation />
          <NeedHelp />
        </div>

      </div>
    </div>
  );
}
