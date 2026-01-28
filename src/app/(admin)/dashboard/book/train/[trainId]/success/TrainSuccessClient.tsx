"use client";

import type { TrainDetails } from "../../types";

/* HEADER */
import TrainSuccessHeader from "./components/TrainSuccessHeader";

/* LEFT */
import BookingSuccessCard from "./components/BookingSuccessCard";
import TrainJourneyDetails from "./components/TrainJourneyDetails";
import PassengerDetails from "./components/PassengerDetails";
import ImportantInfo from "./components/ImportantInfo";
import CancellationPolicy from "./components/CancellationPolicy";

/* RIGHT */
import PriceBreakdown from "./components/PriceBreakdown";
import BookingInformation from "./components/BookingInformation";
import NeedHelp from "./components/NeedHelp";

export default function TrainSuccessClient({ train }: { train: TrainDetails }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">

      {/* ===== PAGE HEADER (FULL WIDTH) ===== */}
      <TrainSuccessHeader bookingId="BKD01236" />

      {/* ===== CONTENT GRID ===== */}
      <div className="grid grid-cols-12 gap-6">

        {/* LEFT COLUMN */}
        <div className="col-span-12 lg:col-span-8 space-y-6">

          <BookingSuccessCard />

          <TrainJourneyDetails train={train} />

          <PassengerDetails
            passengers={[
              {
                name: "Rajesh Kumar",
                age: 34,
                gender: "Male",
                email: "rajesh.kumar@company.com",
                phone: "+91 98765 43210",
                idType: "Aadhaar",
                idNumber: "XXXX XXXX 1234",
              },
            ]}
          />

          <ImportantInfo items={train.importantInfo} />

          <CancellationPolicy rules={train.cancellationPolicy} />
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <PriceBreakdown items={train.fareSummary} />
          <BookingInformation />
          <NeedHelp />
        </div>

      </div>
    </div>
  );
}
