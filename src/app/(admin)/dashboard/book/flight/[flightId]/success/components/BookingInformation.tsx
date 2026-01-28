export default function BookingInformation() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">
        Booking Information
      </h3>

      <InfoBlock
        label="Booked By"
        value="Rajesh Kumar"
        subValue="ID: EMP001"
      />

      <Divider />

      <InfoBlock label="Department" value="Sales" />

      <Divider />

      <InfoBlock label="Booking Date" value="Dec 1, 2025" />

      <Divider />

      <InfoBlock
        label="Approved By"
        value="Manager - Amit Sharma"
        subValue="Dec 1, 2025"
      />
    </div>
  );
}

/* ---------- Helpers ---------- */

function InfoBlock({
  label,
  value,
  subValue,
}: {
  label: string;
  value: string;
  subValue?: string;
}) {
  return (
    <div className="space-y-0.5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-sm font-medium text-slate-900">
        {value}
      </p>
      {subValue && (
        <p className="text-sm text-slate-400">{subValue}</p>
      )}
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-slate-200" />;
}
