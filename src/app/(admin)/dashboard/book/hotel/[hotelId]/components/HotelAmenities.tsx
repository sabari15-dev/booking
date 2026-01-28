import { Hotel } from "../../types";

interface HotelAmenitiesProps {
  hotel?: Hotel; // accept it, but don’t force usage
}

export default function HotelAmenities({
  hotel,
}: HotelAmenitiesProps) {
  const amenities: string[] = [
    "Free WiFi",
    "Swimming Pool",
    "Fitness Center",
    "Restaurant",
    "Room Service",
    "Airport Shuttle",
    "Parking",
    "Spa",
    "Business Center",
    "Laundry Service",
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Hotel Amenities
      </h3>

      <div className="grid grid-cols-1 gap-y-3 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {amenities.map((amenity) => (
          <div
            key={amenity}
            className="flex items-center gap-2"
          >
            {/* CHECK ICON */}
            <div className="flex h-4 w-4 items-center justify-center rounded-full border border-emerald-600">
              <svg
                width="10"
                height="8"
                viewBox="0 0 10 8"
                fill="none"
              >
                <path
                  d="M1 4L4 7L9 1"
                  stroke="#16A9A7"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* TEXT */}
            <p className="text-sm text-[#0F172A]">
              {amenity}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
