"use client";

import ClockIcon from "../../../../../icons/ClockIcon";
import CheckCircleIcon from "../../../../../icons/CheckCircleIcon";
import DotIcon from "../../../../../icons/DotIcon";
import CloseCircleIcon from "../../../../../icons/XCircleIcon";

const stats = [
  {
    label: "Pending Approval",
    value: 4,
    color: "text-[#EF7D05]",
    bg: "bg-[#FFF7ED]",
    Icon: ClockIcon,
  },
  {
    label: "Approved",
    value: 0,
    color: "text-[#16A9A7]",
    bg: "bg-[#ECFDF5]",
    Icon: CheckCircleIcon,
  },
  {
    label: "Rejected",
    value: 0,
    color: "text-[#4A5565]",
    bg: "bg-[#F3F4F6]",
    Icon: CloseCircleIcon,
  },
];

export default function RequestStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((item) => (
        <div
          key={item.label}
          className="flex items-center justify-between rounded-2xl border border-[#E4E7EC] bg-white px-6 py-4 shadow-sm h-[115px]"
        >
          {/* Icon */}
          <div className={`flex items-center justify-center w-12 h-12 rounded-2xl ${item.bg}`}>
            <item.Icon className="w-6 h-6" />
          </div>

          {/* Number + Label */}
          <div className="text-right">
            <div className={`text-[28px] font-bold leading-tight ${item.color}`}>
              {item.value}
            </div>
            <div className="text-[13px] text-[#4A5565]">{item.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
