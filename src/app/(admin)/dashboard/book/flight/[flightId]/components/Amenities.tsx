import { Flight } from "../../types";

interface AmenitiesProps {
  flight: Flight;
}

export default function Amenities({ flight }: AmenitiesProps) {
  const amenities = [
    { key: "entertainment", label: "In-flight Entertainment", enabled: true },
    { key: "meals", label: "Meals Included", enabled: flight.amenities?.meals },
    { key: "wifi", label: "WiFi Available", enabled: flight.amenities?.wifi },
    { key: "power", label: "Power Outlets", enabled: flight.amenities?.power },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-5">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Amenities & Services
      </h3>

      <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
        {amenities
          .filter((a) => a.enabled)
          .map((item) => (
            <div
              key={item.key}
              className="flex items-center gap-2 text-sm text-[#0F172A]"
            >
              {/* Icon */}
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#EF7D05]">
                <svg
                  width="8"
                  height="6"
                  viewBox="0 0 8 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 3L3 5L7 1"
                    stroke="#EF7D05"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              {/* Text */}
              <span>{item.label}</span>
            </div>
          ))}
      </div>
    </div>
  );
}
