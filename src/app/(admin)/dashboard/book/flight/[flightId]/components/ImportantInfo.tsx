export default function ImportantInformation() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-5">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Important Information
      </h3>

      <ul className="space-y-3 text-sm text-[#475569]">
        {[
          "Web check-in opens 48 hours before departure",
          "Check-in counter closes 45 minutes before departure",
          "Valid government-issued photo ID is mandatory",
          "Boarding gate closes 25 minutes before departure",
        ].map((text, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="mt-1 flex h-4 w-4 items-center justify-center rounded-full border border-[#EF7D05]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EF7D05]" />
            </span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
