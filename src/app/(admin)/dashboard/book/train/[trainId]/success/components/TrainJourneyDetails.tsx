import type { TrainDetails } from "../../../types";

interface Props {
  train: TrainDetails;
}

export default function TrainJourneyDetails({ train }: Props) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      {/* HEADER */}
      <div className="mb-6">
        <p className="text-lg font-semibold text-[#0F172A]">
          Journey Details
        </p>
      </div>

      {/* TIMELINE */}
      <div className="flex justify-between items-start mb-8">
        {/* FROM */}
        <div className="w-[230px]">
          <p className="text-2xl font-semibold text-[#0F172A]">
            {train.departureTime}
          </p>
          <p className="text-sm text-[#4A5565]">Bangalore</p>
          <p className="text-sm text-[#6A7282]">{train.from}</p>
          <p className="text-xs text-[#6A7282]">
            Bangalore City Junction
          </p>
          <p className="text-sm text-[#4A5565]">Dec 20, 2025</p>
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-sm text-[#4A5565]">
            {train.duration}
          </p>
          <p className="text-sm text-[#4A5565]">
            {train.name}
          </p>

          {/* divider */}
          <div className="h-px w-[230px] bg-[#D1D5DC]" />
        </div>

        {/* TO */}
        <div className="w-[230px] text-right">
          <p className="text-2xl font-semibold text-[#0F172A]">
            {train.arrivalTime}
          </p>
          <p className="text-sm text-[#4A5565]">Chennai</p>
          <p className="text-sm text-[#6A7282]">{train.to}</p>
          <p className="text-xs text-[#6A7282]">
            Chennai Central
          </p>
          <p className="text-sm text-[#4A5565]">Dec 20, 2025</p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="h-px w-full bg-[#E2E8F0] mb-6" />

      {/* DETAILS GRID */}
      <div className="grid grid-cols-4 gap-y-6 gap-x-8 text-sm">
        <Detail label="Train Name" value={train.name} />
        <Detail label="Train Number" value={train.number} />
        <Detail label="Class" value="AC Chair Car" />
        <Detail label="Quota" value="General" />

        <Detail label="Coach" value="C5" />
        <Detail label="Seat" value="42" />
        <Detail label="PNR" value="8765432109" />
        <Detail label="Booking Ref" value="SHT123456" />
      </div>

      {/* DIVIDER */}
      <div className="h-px w-full bg-[#E2E8F0] my-6" />

      {/* AMENITIES */}
      <div>
        <p className="text-sm text-[#4A5565] mb-3">Amenities</p>

        <div className="flex gap-2">
          {train.amenities.map((a) => (
            <span
              key={a.id}
              className="rounded-full bg-[#EEF2FF] px-4 py-1.5 text-sm text-[#6366F1]"
            >
              {a.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* SMALL HELPER */
function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[#4A5565]">{label}</p>
      <p className="font-medium text-[#0F172A]">{value}</p>
    </div>
  );
}
