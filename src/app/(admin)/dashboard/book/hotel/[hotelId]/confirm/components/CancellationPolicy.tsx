export default function CancellationPolicy() {
  return (
    <div className="rounded-xl border bg-white p-6 space-y-3">
      <h3 className="text-sm font-semibold">
        Cancellation Policy
      </h3>

      <ul className="space-y-2 text-sm text-slate-600">
        <li>• Free cancellation up to 24 hours before check-in</li>
        <li>• 50% refund between 24–12 hours before check-in</li>
        <li>• No refund within 12 hours of check-in</li>
      </ul>
    </div>
  );
}
