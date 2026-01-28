import { Hotel } from "../../types";

export default function RoomAmenities({ hotel }: { hotel?: Hotel }) {
  // fallback until backend adds roomAmenities separately
  const fallbackAmenities: string[] = [
    "Air Conditioning",
    "LED TV",
    "Mini Bar",
    "Coffee Maker",
    "Safe",
    "Balcony",
    "Work Desk",
    "Iron & Board",
  ];

  const amenities: string[] = hotel?.amenities ?? fallbackAmenities;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Room Amenities
      </h3>

      <div className="flex flex-wrap gap-2">
        {amenities.map((a: string) => (
          <span
            key={a}
            className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700"
          >
            {a}
          </span>
        ))}
      </div>
    </div>
  );
}
