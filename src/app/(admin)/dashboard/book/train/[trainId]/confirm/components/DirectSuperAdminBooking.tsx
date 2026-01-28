export default function DirectSuperAdminBooking() {
  return (
    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
      <div className="flex gap-3">
        <img
          src="/icons/success/check.svg"
          className="w-5 h-5"
        />
        <div>
          <p className="font-semibold text-sm">
            Direct Super Admin Booking
          </p>
          <p className="text-sm text-gray-600">
            Booking confirmed instantly. Employees will be notified.
          </p>
        </div>
      </div>
    </div>
  );
}
