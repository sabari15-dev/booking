export default function HotelBookingHeaderCard() {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <p className="font-semibold text-[#101828]">
              Hotel Booking
            </p>
            <p className="text-sm text-[#6A7282]">
              Booked on Dec 1, 2025
            </p>
          </div>
  
          <span className="text-xs font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
            Confirmed
          </span>
        </div>
  
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-700">
          Booking confirmed. E-ticket has been sent to your email.
        </div>
      </div>
    );
  }
  