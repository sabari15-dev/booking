import { Bus } from "../../../types";

export default function BusBookingHeaderCard({ bus }: { bus: Bus }) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4">

      {/* TOP ROW */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F3FF]">
            <img src="/icons/bus.svg" alt="bus" className="h-5 w-5" />
          </div>

          <div>
            <p className="font-semibold text-[#0F172A]">
              Bus Booking
            </p>
            <p className="text-sm text-[#6A7282]">
              Booked on Dec 1, 2025
            </p>
          </div>
        </div>

        <span className="flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-medium text-[#008236]">
          <img
            src="/icons/check-circle-green.svg"
            alt="confirmed"
            className="h-4 w-4"
          />
          Confirmed
        </span>
      </div>

      {/* GREEN INFO */}
      <div className="rounded-lg border border-[#B9F8CF] bg-[#F0FDF4] p-4">
        <p className="text-sm font-medium text-[#0D542B]">
          Booking Confirmed
        </p>
        <p className="text-sm text-[#008236]">
          Your booking has been confirmed. E-ticket has been sent to your email.
        </p>
      </div>
    </div>
  );
}
