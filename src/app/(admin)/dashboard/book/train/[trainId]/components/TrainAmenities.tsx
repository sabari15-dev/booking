import { TrainAmenity } from "../../types";

export default function TrainAmenities({
  amenities,
}: {
  amenities: TrainAmenity[];
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-5">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Amenities & Services
      </h3>

      <div className="flex flex-wrap gap-x-12 gap-y-4">
        {amenities
          .filter((a) => a.available)
          .map((a) => (
            <div
              key={a.id}
              className="flex items-center gap-2 text-sm text-[#0F172A]"
            >
              {/* Icon */}
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#6366F1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
              </span>

              <span>{a.label}</span>
            </div>
          ))}
      </div>
    </div>
  );
}
