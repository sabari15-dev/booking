"use client";

import { useRouter } from "next/navigation";
import { useBuses } from "../useBuses";
import { Bus } from "../types";

/* HEADER */
import BusDetailsHeader from "../[busId]/confirm/components/BusDetailsHeader";

/* LEFT */
import BusJourneySummary from "./confirm/components/BusJourneySummary";
import Amenities from "./components/Amenities";
import ImportantInfo from "./components/ImportantInfo";
import CancellationPolicy from "./components/CancellationPolicy";

/* RIGHT */
import BusFareSummary from "./confirm/components/BusFareSummary";
import WhyBookThisBus from "./components/WhyBookThisBus";

interface Props {
  busId: string;
}

export default function BusDetailsClient({ busId }: Props) {
  const router = useRouter();
  const { buses, isLoading } = useBuses();

  if (isLoading) return null;

  const bus = buses.find((b: Bus) => b.id === busId);
  if (!bus) return null;

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">

      {/* TOP HEADER */}
      <BusDetailsHeader bus={bus} totalFare={bus.price} />

      <div className="grid grid-cols-12 gap-6">
        {/* LEFT */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <BusJourneySummary bus={bus} />
          <Amenities amenities={bus.amenities} />

          <ImportantInfo
            items={[
              "Arrive at boarding point at least 15 minutes early",
              "Carry ticket and valid ID proof",
              "Limited luggage space available",
            ]}
          />

          <CancellationPolicy
            items={[
              "Free cancellation up to 24 hours before departure",
              "50% refund between 24–12 hours before departure",
              "25% refund between 12–3 hours before departure",
              "No refund less than 3 hours before departure",
            ]}
          />
        </div>

        {/* RIGHT */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
        <BusFareSummary price={bus.price} busId={bus.id} />
          <WhyBookThisBus />
        </div>
      </div>
    </div>
  );
}
