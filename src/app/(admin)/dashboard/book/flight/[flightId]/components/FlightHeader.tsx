import { Flight } from "../../types";
import FlightTimeline from "../../../components/FlightTimeline";

export default function FlightHeader({ flight }: { flight: Flight }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6">
      {/* Top Row */}
      <div className="flex items-center justify-between">
        {/* Airline */}
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50">
            <img
              src="/icons/airplane-orange.svg"
              className="h-6 w-6"
              alt=""
            />
          </div>

          <div>
            <p className="font-semibold text-[#0F172A]">
              {flight.airline}
            </p>
            <p className="text-sm text-[#6A7282]">
              {flight.airlineCode}
            </p>
          </div>

          <div className="flex items-center gap-1 text-sm text-[#4A5565]">
            ⭐ {flight.rating}
          </div>
        </div>

        {/* Price */}
        <div className="text-right">
          <p className="text-sm text-[#6A7282]">Total Fare</p>
          <p className="text-2xl font-bold text-[#EF7D05]">
            ₹{flight.price.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-6">
        <FlightTimeline
        departureTime={flight.segments[0].departureTime}
        departureCode={flight.segments[0].from}
        departureCity="Mumbai"
        departureTerminal="Terminal 2"

        arrivalTime={flight.segments[0].arrivalTime}
        arrivalCode={flight.segments[0].to}
        arrivalCity="Delhi"
        arrivalTerminal="Terminal 3"

        duration={flight.segments[0].duration}
        stops={flight.stops}
        />

      </div>

      {/* Meta Info */}
      <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-[#6A7282]">Class</p>
          <p className="font-medium">{flight.fareType}</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Seats Available</p>
          <p className="font-medium">{flight.seatsLeft}</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Travel Date</p>
          <p className="font-medium">December 15th, 2025</p>
        </div>
      </div>
    </div>
  );
}
