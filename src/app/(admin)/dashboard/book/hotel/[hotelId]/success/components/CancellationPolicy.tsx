export default function CancellationPolicy({
  items,
}: {
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-4">
      <h3 className="text-lg font-semibold text-[#101828]">
        Cancellation Policy
      </h3>

      <ul className="space-y-2 text-sm text-[#364153]">
        {items.map((item, index) => (
          <li key={index} className="flex gap-2">
            <span className="text-[#99A1AF] mt-1">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
