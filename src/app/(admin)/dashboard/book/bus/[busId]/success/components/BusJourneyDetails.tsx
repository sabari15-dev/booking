import { Bus } from "../../../types";

interface Props {
  bus: Bus;
  seat: string;
}

export default function BusJourneyDetails({ bus, seat }: Props) {
  return (
    <div className="flex flex-col gap-10 rounded-2xl border border-[#E2E8F0] bg-white p-6">

      {/* ===== TITLE ===== */}
      <div>
        <p className="text-[#0F172A] text-lg font-semibold">
          Journey Details
        </p>
      </div>

      {/* ===== TIMELINE ===== */}
      <div className="flex justify-between items-start">

        {/* FROM */}
        <div className="space-y-1">
          <p className="text-2xl font-semibold text-[#0F172A]">
            {bus.departureTime}
          </p>
          <p className="text-sm text-[#4A5565]">
            {bus.from}
          </p>
          <p className="text-sm text-[#6A7282]">
            Boarding Point
          </p>
          <p className="text-sm text-[#4A5565]">
            {/* static date placeholder */}
            Nov 28, 2025
          </p>
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center gap-2 pt-4">
          <p className="text-sm text-[#4A5565]">
            {bus.duration}
          </p>
          <p className="text-sm text-[#4A5565]">
            {bus.operator}
          </p>

          {/* ROUTE ICON */}
          <img
            src="/icons/route.svg"
            alt="route"
            className="w-24"
          />
        </div>

        {/* TO */}
        <div className="space-y-1 text-right">
          <p className="text-2xl font-semibold text-[#0F172A]">
            {bus.arrivalTime}
          </p>
          <p className="text-sm text-[#4A5565]">
            {bus.to}
          </p>
          <p className="text-sm text-[#6A7282]">
            Dropping Point
          </p>
          <p className="text-sm text-[#4A5565]">
            Nov 29, 2025
          </p>
        </div>
      </div>

      <div className="h-px bg-[#E2E8F0]" />

      {/* ===== META INFO ===== */}
      <div className="grid grid-cols-4 gap-6 text-sm">
        <Meta label="Operator" value={bus.operator} />
        <Meta label="Bus Type" value={bus.busType} />
        <Meta label="Seat Type" value="Sleeper" />
        <Meta label="Seat Number" value={seat} />
      </div>

      <div className="h-px bg-[#E2E8F0]" />

      {/* ===== AMENITIES ===== */}
      <div className="space-y-3">
        <p className="text-sm text-[#4A5565]">
          Amenities
        </p>

        <div className="flex flex-wrap gap-2">
          {bus.amenities.map((a) => (
            <span
              key={a.id}
              className="rounded-full border border-[rgba(139,92,246,0.19)] bg-[#F5F3FF] px-3 py-1.5 text-sm text-[#8B5CF6]"
            >
              {a.label}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}

/* ===== META ITEM ===== */
function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[#4A5565]">{label}</p>
      <p className="font-medium text-[#0F172A]">{value}</p>
    </div>
  );
}
