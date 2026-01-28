import { DroppingStation } from "../../types";

export default function DroppingStations({
  points,
}: {
  points: DroppingStation[];
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Dropping Stations
      </h3>

      <div className="space-y-3">
        {points.map((p) => (
          <div
            key={p.code}
            className="flex items-center gap-4 rounded-lg bg-indigo-50 p-4"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500 text-white">
              📍
            </div>

            <div>
              <p className="text-sm font-medium text-[#0F172A]">{p.name}</p>
              <p className="text-xs text-[#6A7282]">
                Arrival: {p.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
