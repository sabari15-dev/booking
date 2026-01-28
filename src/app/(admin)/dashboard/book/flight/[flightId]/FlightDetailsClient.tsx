"use client";

import { useRouter } from "next/navigation";
import { Flight } from "../types";

import FlightHeader from "./components/FlightHeader";
import FareSummary from "./components/FareSummary";
import BaggageInfo from "./components/BaggageInfo";
import Amenities from "./components/Amenities";
import ImportantInfo from "./components/ImportantInfo";
import CancellationPolicy from "./components/CancellationPolicy";
import WhyBookThisFlight from "./components/WhyBookThisFlight";

interface Props {
  flight: Flight;
}

export default function FlightDetailsClient({ flight }: Props) {
  const router = useRouter();

  return (
    <div className="w-full pt-6">
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT */}
        <div className="col-span-8 space-y-6">
          <FlightHeader flight={flight} />
          <BaggageInfo flight={flight} />
          <Amenities flight={flight} />
          <ImportantInfo />
          <CancellationPolicy />
        </div>

        {/* RIGHT */}
        <div className="col-span-4 space-y-6">
          <FareSummary
            baseFare={4350}
            fuelSurcharge={696}
            taxes={754}
            total={flight.price}
            onContinue={() =>
              router.push(
                `/dashboard/book/flight/${flight.id}/confirm`
              )
            }
          />

          <WhyBookThisFlight />
        </div>
      </div>
    </div>
  );
}
