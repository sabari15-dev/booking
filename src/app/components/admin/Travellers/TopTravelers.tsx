export default function TopTravelers() {
  const travelers = [
    { id: 1, name: "Sarah Johnson", emp: "EMP-1234", trips: 24, spent: "₹2,45,000" },
    { id: 2, name: "Michael Chen", emp: "EMP-1235", trips: 18, spent: "₹1,80,000" },
    { id: 3, name: "Priya Sharma", emp: "EMP-1236", trips: 15, spent: "₹1,50,000" },
    { id: 4, name: "Rahul Verma", emp: "EMP-1237", trips: 12, spent: "₹1,30,000" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E4E7EC] p-6 lg:p-7 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[#101828] font-semibold text-lg">
          Top Travelers This Month
        </h2>
        <button className="text-[#EF7D05] text-sm font-medium">
          View All →
        </button>
      </div>

      <div className="space-y-3">
        {travelers.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between bg-[#F9FAFB] rounded-xl px-4 py-3 lg:py-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-linear-to-b from-[#EF7D05] to-[#16A9A7] flex items-center justify-center text-white font-semibold text-sm">
                {t.id}
              </div>
              <div>
                <p className="text-[#101828] font-semibold text-sm">{t.name}</p>
                <p className="text-[#6A7282] text-xs">{t.emp}</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[#101828] font-semibold text-sm">{t.trips} trips</p>
              <p className="text-[#4A5565] text-xs">{t.spent}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
