interface StatsCardProps {
  icon: React.ReactNode;
  value: number | string;
  label: string;
}

export default function StatsCard({ icon, value, label }: StatsCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 w-60px-[130px]">
      {/* top row: icon + value */}
      <div className="flex items-start justify-between">
        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FFF7ED]">
          {icon}
        </div>

        <span className="text-[22px] font-semibold text-[#101828]">
          {value}
        </span>
      </div>

      {/* label */}
      <p className="text-sm text-[#4A5565]">{label}</p>
    </div>
  );
}
