"use client";

import HotelHeader from "./components/HotelHeader";
import HotelAmenities from "./components/HotelAmenities";
import RoomAmenities from "./components/RoomAmenities";
import ImportantInfo from "./components/ImportantInfo";
import CancellationPolicy from "./components/CancellationPolicy";
import PriceSummary from "./components/PriceSummary";
import WhyBookThisHotel from "./components/WhyBookThisHotel";

import { Hotel } from "../types";

/* ✅ Explicit props interface (IMPORTANT) */
interface HotelDetailsClientProps {
  hotel: Hotel;
}

export default function HotelDetailsClient({
  hotel,
}: HotelDetailsClientProps) {
  return (
    <div className="w-full pt-6">
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT */}
        <div className="col-span-8 space-y-6">
          <HotelHeader hotel={hotel} />
          <HotelAmenities hotel={hotel} />
          <RoomAmenities hotel={hotel} />
          <ImportantInfo />
          <CancellationPolicy />
        </div>

        {/* RIGHT */}
        <div className="col-span-4 space-y-6">
          <PriceSummary hotel={hotel} />
          <WhyBookThisHotel />
        </div>
      </div>
    </div>
  );
}
