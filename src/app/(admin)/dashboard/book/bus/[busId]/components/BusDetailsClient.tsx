"use client";

import { mockBuses } from "../../mockBuses";
import { mockBusDetails } from "../../mockBusDetails";

import BusHeader from "./BusHeader";
import BoardingPoints from "./BoardingPoints";
import DroppingPoints from "./DroppingPoints";
import Amenities from "./Amenities";
import ImportantInformation from "./ImportantInfo";
import CancellationPolicy from "./CancellationPolicy";
import FareSummary from "./FareSummary";
import WhyBookThisBus from "./WhyBookThisBus";

export default function BusDetailsClient({ busId }: { busId: string }) {
  const bus = mockBuses.find((b) => b.id === busId);
  const details = mockBusDetails.find((d) => d.busId === busId);

  if (!bus || !details) return null;

  return (
<div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
  {/* LEFT */}
  <div className="space-y-6">
    <BusHeader bus={bus} />
    <BoardingPoints points={details.boardingPoints} />
    <DroppingPoints points={details.droppingPoints} />
    <Amenities amenities={bus.amenities} />
    <ImportantInformation items={details.importantInfo} />
    <CancellationPolicy items={details.cancellationPolicy} />
  </div>

  {/* RIGHT — NON-STICKY */}
  <div className="space-y-4">
    <FareSummary price={bus.price} />
    <WhyBookThisBus />
  </div>
</div>

  );
}
