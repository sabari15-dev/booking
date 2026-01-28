export default function CancellationPolicy() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold mb-4">Cancellation Policy</h3>
      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
        <li>Free cancellation up to 24 hours before departure</li>
        <li>50% refund between 24–12 hours before departure</li>
        <li>25% refund between 12–3 hours before departure</li>
        <li>No refund less than 3 hours before departure</li>
      </ul>
    </div>
  );
}
