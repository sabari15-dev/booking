export default function WalletStatsCard({
  label,
  amount,
  icon,
  color,
}: {
  label: string;
  amount: number;
  icon: string;
  color: "green" | "orange" | "blue" | "red";
}) {
  const COLORS = {
    green: {
      bgIcon: "bg-[#E6FFF3]",
      text: "text-[#0BA376]",
    },
    orange: {
      bgIcon: "bg-[#FFF4E5]",
      text: "text-[#EF7D05]",
    },
    blue: {
      bgIcon: "bg-[#E8F4FF]",
      text: "text-[#0A6CFF]",
    },
    red: {
      bgIcon: "bg-[#FFEAEA]",
      text: "text-[#D92D20]",
    },
  };

  const c = COLORS[color];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm animate-slideUp">
      {/* ICON TOP LEFT */}
      <div className={`${c.bgIcon} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
        <img src={`/icons/${icon}.svg`} className="w-5 h-5" />
      </div>

      {/* LABEL */}
      <p className="text-gray-600 text-sm mb-1">{label}</p>

      {/* AMOUNT */}
      <p className="text-2xl font-bold text-gray-900 mb-3">₹{amount.toLocaleString()}</p>

      {/* THIS MONTH */}
      <p className={`text-xs font-medium ${c.text}`}>This month</p>
    </div>
  );
}
