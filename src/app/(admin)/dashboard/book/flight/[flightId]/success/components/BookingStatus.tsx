"use client";

export default function BookingStatus() {
  return (
    <div className="rounded-xl border border-green-200 bg-green-50 p-4">
      <p className="font-medium text-green-700">
        Booking Confirmed
      </p>
      <p className="text-sm text-green-600">
        Your booking has been confirmed. E-ticket has been sent to your email.
      </p>
    </div>
  );
}
