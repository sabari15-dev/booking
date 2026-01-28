"use client";

interface Props {
  bookingId: string;
}

export default function TrainDetailsHeader({ bookingId }: Props) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <button className="mb-2 text-sm text-slate-600 hover:underline">
          ← Back to Bookings
        </button>

        <h1 className="text-2xl font-semibold text-slate-900">
          Booking Details
        </h1>

        <p className="text-sm text-slate-500">
          Booking ID: {bookingId}
        </p>
      </div>

      <div className="flex gap-2">
        <button className="rounded-lg border px-3 py-2 text-sm">
          Download Ticket
        </button>
        <button className="rounded-lg border px-3 py-2 text-sm">
          Print
        </button>
        <button className="rounded-lg border px-3 py-2 text-sm">
          Share
        </button>
      </div>
    </div>
  );
}
