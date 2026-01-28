export default function CancellationPolicy({
  rules,
}: {
  rules: string[];
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-5">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Cancellation Policy
      </h3>

      <ul className="space-y-3 text-sm text-[#475569]">
        {rules.map((rule, index) => (
          <li key={index} className="flex items-start gap-3">
            {/* Grey bullet */}
            <span className="mt-2 h-2 w-2 rounded-full bg-[#94A3B8]" />
            <span>{rule}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
