export default function WhyBookThisFlight() {
  const reasons = [
    "Best price for this route",
    "Convenient departure time",
    "High customer rating",
    "Direct flight - saves time",
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-5">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Why Book This Flight?
      </h3>

      <ul className="space-y-3">
        {reasons.map((reason, index) => (
          <li key={index} className="flex items-start gap-3">
            {/* Green check icon */}
            <span className="mt-1 flex h-4 w-4 items-center justify-center rounded-full border border-[#16A34A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            </span>

            <span className="text-sm text-[#0F172A]">
              {reason}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
