export default function CancellationPolicy() {
  const policies = [
    "Free cancellation up to 48 hours before check-in",
    "50% refund between 48–24 hours before check-in",
    "25% refund between 24–12 hours before check-in",
    "No refund less than 12 hours before check-in",
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Cancellation Policy
      </h3>

      <ul className="space-y-2 text-sm text-gray-600">
        {policies.map((p) => (
          <li key={p} className="flex gap-2">
            <span>•</span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
