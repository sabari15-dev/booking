"use client";

import { useState } from "react";

/* SHARED / HEADER */
import FlightHeader from "../components/FlightHeader";
import AdminBookingFlow from "../../..//components/AdminBookingFlow";

/* LEFT SIDE */
import BaggageInfo from "../components/BaggageInfo";
import Amenities from "../components/Amenities";
import ImportantInfo from "../components/ImportantInfo";
import CancellationPolicy from "../components/CancellationPolicy";

/* RIGHT SIDE */
import SelectedEmployees from "./components/SelectedEmployees";
import ConfirmFareSummary from "./components/ConfirmFareSummary";
import WhyBookThisFlight from "../components/WhyBookThisFlight";
import DirectSuperAdminBooking from "./components/DirectSuperAdminBooking";

/* TYPES */
import { Flight } from "../../types";

interface Props {
  flight: Flight;
}

export default function ConfirmFlightClient({ flight }: Props) {
  const [step, setStep] = useState<1 | 2>(1);

  /* TEMP FARE BREAKUP */
  const baseFare = flight.price;
  const fuelSurcharge = Math.round(baseFare * 0.1);
  const taxes = Math.round(baseFare * 0.15);
  const total = baseFare + fuelSurcharge + taxes;

  /* TEMP EMPLOYEES */
  const selectedEmployees = [
    {
      id: "EMP-1234",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      department: "Engineering",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
      
      {/* ✅ BOOKING FLOW (CONFIRM PAGE ONLY) */}
      <AdminBookingFlow currentStep={3} />

      {/* HEADER */}
      <FlightHeader flight={flight} />

      {/* MAIN GRID */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* LEFT COLUMN */}
        <div className="col-span-12 lg:col-span-8 space-y-6">

          <BaggageInfo flight={flight} />
          <Amenities flight={flight} />
          <ImportantInfo />
          <CancellationPolicy />
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {step === 1 && (
            <>
              <SelectedEmployees employees={selectedEmployees} />

              <ConfirmFareSummary
                baseFare={baseFare}
                fuelSurcharge={fuelSurcharge}
                taxes={taxes}
                total={total}
                onConfirm={() => setStep(2)}
              />

              <WhyBookThisFlight />
              <DirectSuperAdminBooking />
            </>
          )}

          {step === 2 && (
            <ConfirmFareSummary
              baseFare={baseFare}
              fuelSurcharge={fuelSurcharge}
              taxes={taxes}
              total={total}
            />
          )}
        </div>
      </div>
    </div>
  );
}
