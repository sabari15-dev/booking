export default function BookingInformation() {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-4">
      <h3 className="text-lg font-semibold text-[#101828]">
        Booking Information
      </h3>

      <div className="space-y-3 text-sm">
        <div>
          <p className="text-[#6A7282]">Booked By</p>
          <p className="font-medium">Rajesh Kumar</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Department</p>
          <p className="font-medium">Sales</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Booking Date</p>
          <p className="font-medium">Dec 1, 2025</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Approved By</p>
          <p className="font-medium">Manager – Amit Sharma</p>
        </div>
      </div>
    </div>
  );
}
