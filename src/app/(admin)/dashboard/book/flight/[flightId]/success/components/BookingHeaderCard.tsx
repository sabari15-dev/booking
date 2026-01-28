import Image from "next/image";
import { Flight } from "../../../../flight/types"; // ✅ ADD THIS

type Props = {
  flight: Flight;
};

export default function BookingHeaderCard({ flight }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-50">
            <Image src="/icons/flight.svg" alt="" width={24} height={24} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Flight Booking
            </h2>
            <p className="text-sm text-slate-500">
              Booked on Dec 1, 2025
            </p>
          </div>
        </div>

        <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          <Image src="/icons/check.svg" alt="" width={14} height={14} />
          Confirmed
        </span>
      </div>

      <div className="flex gap-3 items-start rounded-xl border border-green-200 bg-green-50 p-4 text-green-700 text-sm">
        <Image src="/icons/check-circle.svg" alt="" width={18} height={18} />
        <p>
          Your booking has been confirmed. E-ticket has been sent to your email.
        </p>
      </div>
    </div>
  );
}
