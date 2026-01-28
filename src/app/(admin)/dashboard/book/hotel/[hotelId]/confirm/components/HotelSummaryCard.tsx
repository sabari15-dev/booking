import { HotelBooking } from "../../../types";

export default function HotelSummaryCard({
  booking,
}: {
  booking: HotelBooking;
}) {
  const { hotel } = booking;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center">
          <img
            src="/icons/hotel.svg"
            alt="Hotel"
            className="h-5 w-5"
          />
        </div>

        <div className="flex-1">
          <p className="text-base font-semibold text-slate-900">
            {hotel.name}
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>5-Star Luxury Hotel</span>
            <span className="flex items-center gap-1 text-amber-500">
              <img
                src="/icons/star.svg"
                className="h-4 w-4"
                alt="rating"
              />
              {hotel.rating}
            </span>
          </div>
        </div>
      </div>

      {/* CHECK-IN / CHECK-OUT */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-emerald-50 p-3 space-y-1">
          <p className="text-xs text-slate-500">Check-in</p>
          <p className="text-sm font-semibold">
            {booking.checkInDate}
          </p>
          <p className="text-xs text-slate-600">
            {booking.checkInTime}
          </p>
        </div>

        <div className="rounded-lg bg-emerald-50 p-3 space-y-1">
          <p className="text-xs text-slate-500">Check-out</p>
          <p className="text-sm font-semibold">
            {booking.checkOutDate}
          </p>
          <p className="text-xs text-slate-600">
            {booking.checkOutTime}
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-slate-200" />

      {/* ROOM DETAILS */}
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-slate-500">Room Type</p>
          <p className="font-semibold text-slate-900">
            {hotel.roomType}
          </p>
        </div>

        <div>
          <p className="text-slate-500">Rooms</p>
          <p className="font-semibold text-slate-900">
            {booking.rooms}
          </p>
        </div>

        <div>
          <p className="text-slate-500">Nights</p>
          <p className="font-semibold text-slate-900">
            {booking.nights}
          </p>
        </div>
      </div>
    </div>
  );
}
