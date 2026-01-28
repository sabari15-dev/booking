export default function BookingInformation() {
  return (
    <div className="w-full rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
      
      {/* TITLE */}
      <h3 className="text-[#0F172A] text-lg font-semibold">
        Booking Information
      </h3>

      {/* BOOKED BY */}
      <div className="space-y-1">
        <p className="text-[#4A5565] text-sm">Booked By</p>
        <p className="text-[#0F172A] text-sm font-medium">Rajesh Kumar</p>
        <p className="text-[#6A7282] text-sm">ID: EMP001</p>
      </div>

      <Divider />

      {/* DEPARTMENT */}
      <div className="space-y-1">
        <p className="text-[#4A5565] text-sm">Department</p>
        <p className="text-[#0F172A] text-sm font-medium">Sales</p>
      </div>

      <Divider />

      {/* BOOKING DATE */}
      <div className="space-y-1">
        <p className="text-[#4A5565] text-sm">Booking Date</p>
        <p className="text-[#0F172A] text-sm font-medium">
          Dec 1, 2025
        </p>
      </div>

      <Divider />

      {/* APPROVED BY */}
      <div className="space-y-1">
        <p className="text-[#4A5565] text-sm">Approved By</p>
        <p className="text-[#0F172A] text-sm font-medium">
          Manager – Amit Sharma
        </p>
        <p className="text-[#6A7282] text-sm">Dec 1, 2025</p>
      </div>

    </div>
  );
}

/* ───────────────────────── */

function Divider() {
  return <div className="h-px w-full bg-[#E2E8F0]" />;
}
