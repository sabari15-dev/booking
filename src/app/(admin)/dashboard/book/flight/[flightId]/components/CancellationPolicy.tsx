export default function CancellationPolicy() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-5">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Cancellation Policy
      </h3>

      <ul className="space-y-3 text-sm text-[#475569]">
        {[
          "Free cancellation up to 24 hours before departure",
          "50% refund between 24–12 hours before departure",
          "25% refund between 12–3 hours before departure",
          "No refund less than 3 hours before departure",
        ].map((text, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#94A3B8]" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
