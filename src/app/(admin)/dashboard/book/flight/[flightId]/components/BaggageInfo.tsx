import { Flight } from "../../types";

interface BaggageInfoProps {
  flight: Flight;
}

export default function BaggageInfo({ flight }: BaggageInfoProps) {
  const baggage = flight.baggage;

  if (!baggage) return null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-lg font-semibold text-[#0F172A]">
        Baggage Information
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {/* Check-in */}
        <div className="rounded-lg bg-[#FFF7ED] p-4">
          <p className="text-sm font-medium text-[#0F172A]">
            Check-in Baggage
          </p>
          <p className="mt-1 text-2xl font-bold text-[#0F172A]">
            {baggage.checkIn}
          </p>
          <p className="mt-1 text-xs text-[#6A7282]">
            Per passenger, included in fare
          </p>
        </div>

        {/* Cabin */}
        <div className="rounded-lg bg-[#FFF7ED] p-4">
          <p className="text-sm font-medium text-[#0F172A]">
            Cabin Baggage
          </p>
          <p className="mt-1 text-2xl font-bold text-[#0F172A]">
            {baggage.cabin}
          </p>
          <p className="mt-1 text-xs text-[#6A7282]">
            Per passenger, included in fare
          </p>
        </div>
      </div>
    </div>
  );
}
