export default function BookingSuccessCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <p className="text-lg font-semibold text-[#0F172A]">Train Booking</p>
      <p className="text-sm text-[#4A5565]">Booked on Dec 1, 2025</p>

      <div className="mt-4 rounded-xl bg-[#F0FDF4] p-4">
        <p className="font-medium text-green-800">Booking Confirmed</p>
        <p className="text-sm text-green-700">
          Your booking has been confirmed. E-ticket has been sent to your email.
        </p>
      </div>
    </div>
  );
}
