import { Flight } from "../../../types";

type Props = {
  flight: Flight;
  seat: string;
};

export default function JourneyDetails({ flight, seat }: Props) {
  const s = flight.segments[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      {/* ===== TITLE ===== */}
      <h3 className="text-lg font-semibold mb-8">
        Journey Details
      </h3>

      {/* ===== TOP ROW ===== */}
      <div className="grid grid-cols-3 items-start gap-6 mb-8">
        {/* ===== DEPARTURE ===== */}
        <div className="flex flex-col gap-1">
          <p className="text-3xl font-semibold text-slate-900">
            {s.departureTime}
          </p>
          <p className="text-sm text-slate-600">
            {s.from}
          </p>
        </div>

        {/* ===== DURATION (FIXED ALIGNMENT) ===== */}
        <div className="flex flex-col items-center gap-2 pt-2">
          <p className="text-sm text-slate-500">
            {s.duration}
          </p>

          <div className="flex items-center w-full max-w-[160px]">
            <div className="flex-1 h-px bg-slate-300" />
            <span className="mx-2 text-orange-500 text-sm">✈</span>
            <div className="flex-1 h-px bg-slate-300" />
          </div>

          <p className="text-sm text-slate-500">
            Non-stop
          </p>
        </div>

        {/* ===== ARRIVAL ===== */}
        <div className="flex flex-col gap-1 items-end text-right">
          <p className="text-3xl font-semibold text-slate-900">
            {s.arrivalTime}
          </p>
          <p className="text-sm text-slate-600">
            {s.to}
          </p>
        </div>
      </div>

      {/* ===== META GRID ===== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
        <Meta label="Airline" value="—" />
        <Meta label="Flight Number" value="—" />
        <Meta label="Class" value="Economy" />
        <Meta label="Seat" value={seat} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Meta label="PNR" value="—" />
        <Meta label="Booking Ref" value="—" />
        <Meta
          label="Baggage Allowance"
          value="15 kg Check-in, 7 kg Cabin"
        />
      </div>

      {/* ===== AMENITIES ===== */}
      <div>
        <p className="text-xs text-slate-500 mb-2">
          Amenities
        </p>

        <div className="flex flex-wrap gap-2">
          <Amenity text="Meal" />
          <Amenity text="WiFi Available" />
          <Amenity text="Power Outlet" />
        </div>
      </div>
    </div>
  );
}

/* ===== HELPERS ===== */

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs text-slate-500">
        {label}
      </p>
      <p className="text-sm font-medium text-slate-900">
        {value}
      </p>
    </div>
  );
}

function Amenity({ text }: { text: string }) {
  return (
    <span className="px-3 py-1.5 rounded-md border border-orange-200 bg-orange-50 text-orange-600 text-sm">
      {text}
    </span>
  );
}
