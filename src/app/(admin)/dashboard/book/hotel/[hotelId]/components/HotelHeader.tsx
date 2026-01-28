import { Hotel } from "../../types";

export default function HotelOverviewCard({ hotel }: { hotel: Hotel }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      {/* ===== TOP: HOTEL INFO ===== */}
      <div className="flex items-start gap-4">
        {/* ICON */}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="text-emerald-600"
          >
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="3"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M7 7h2v2H7zM11 7h2v2h-2zM15 7h2v2h-2zM7 11h2v2H7zM11 11h2v2h-2zM15 11h2v2h-2zM7 15h10v2H7z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* TEXT */}
        <div className="flex flex-col gap-1">
          <h1 className="text-base font-semibold text-[#0F172A]">
            {hotel.name}
          </h1>

          <div className="flex items-center gap-2 text-sm">
            <div className="flex text-emerald-600">
              {"★".repeat(Math.floor(hotel.rating))}
              <span className="text-gray-300">
                {"★".repeat(5 - Math.floor(hotel.rating))}
              </span>
            </div>
            <span className="text-gray-500">
              {hotel.rating.toFixed(1)}
            </span>
            <span className="text-gray-400">
              ({hotel.reviews} reviews)
            </span>
          </div>

          <p className="flex items-center gap-1 text-sm text-gray-600">
            <span className="text-emerald-600">📍</span>
            {hotel.address}
          </p>
        </div>
      </div>

      {/* ===== CHECK-IN / CHECK-OUT ===== */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-emerald-50 p-4">
          <p className="text-xs text-gray-500">Check-in</p>
          <p className="mt-1 text-sm font-semibold text-[#0F172A]">
            December 15th, 2025
          </p>
          <p className="text-xs text-gray-500">From 2:00 PM</p>
        </div>

        <div className="rounded-lg bg-emerald-50 p-4">
          <p className="text-xs text-gray-500">Check-out</p>
          <p className="mt-1 text-sm font-semibold text-[#0F172A]">
            December 17th, 2025
          </p>
          <p className="text-xs text-gray-500">Until 11:00 AM</p>
        </div>
      </div>

      {/* ===== DIVIDER ===== */}
      <div className="my-5 h-px w-full bg-gray-200" />

      {/* ===== BOTTOM INFO ROW ===== */}
      <div className="grid grid-cols-2 gap-y-4 text-sm md:grid-cols-4">
        <div>
          <p className="text-gray-500">Room Type</p>
          <p className="font-medium text-[#0F172A]">
            {hotel.roomType}
          </p>
        </div>

        <div>
          <p className="text-gray-500">Rooms</p>
          <p className="font-medium text-[#0F172A]">1 Room</p>
        </div>

        <div>
          <p className="text-gray-500">Guests</p>
          <p className="font-medium text-[#0F172A]">
            {hotel.guests ?? "2 Adults"}
          </p>
        </div>

        <div>
          <p className="text-gray-500">Nights</p>
          <p className="font-medium text-[#0F172A]">2 Nights</p>
        </div>
      </div>
    </div>
  );
}
