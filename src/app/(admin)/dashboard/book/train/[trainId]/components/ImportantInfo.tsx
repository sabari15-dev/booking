export default function ImportantInfo({
  items,
}: {
  items: string[];
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-5">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Important Information
      </h3>

      <ul className="space-y-3 text-sm text-[#475569]">
        {items.map((text, index) => (
          <li key={index} className="flex items-start gap-3">
            {/* Bullet */}
            <span className="mt-2 h-2 w-2 rounded-full bg-[#6366F1]" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
