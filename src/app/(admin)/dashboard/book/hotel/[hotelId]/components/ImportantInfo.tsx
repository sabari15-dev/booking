export default function ImportantInfo() {
  const info = [
    "Valid government-issued photo ID required at check-in",
    "Check-in time: 2:00 PM | Check-out time: 11:00 AM",
    "Early check-in and late check-out subject to availability",
    "Pets are not allowed",
    "Smoking is prohibited in all rooms",
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Important Information
      </h3>

      <ul className="space-y-2 text-sm text-gray-600">
        {info.map((item) => (
          <li key={item} className="flex gap-2">
            <span>•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
