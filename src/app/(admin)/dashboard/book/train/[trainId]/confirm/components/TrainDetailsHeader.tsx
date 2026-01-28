"use client";

interface Props {
  from: string;
  to: string;
  date: string;
  totalFare: number;
  perEmployeeFare: number;
  employeesCount: number;
}

export default function TrainDetailsHeader({
  from,
  to,
  date,
  totalFare,
  perEmployeeFare,
  employeesCount,
}: Props) {
  return (
    <div className="flex justify-between items-start w-full">
      {/* LEFT */}
      <div className="flex flex-col gap-1">
        <h1 className="text-[30px] font-extrabold tracking-[-0.02em] text-[#101828]">
          Train Details
        </h1>

        <p className="text-sm text-[#4A5565]">
          {from} → {to} • {date}
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex flex-col items-end">
        <p className="text-sm text-[#4A5565]">Total Fare</p>

        <p className="text-[30px] font-bold text-[#EF7D05] leading-tight">
          ₹{totalFare.toLocaleString()}
        </p>

        <p className="text-xs text-[#6A7282]">
          ₹{perEmployeeFare.toLocaleString()} × {employeesCount} employees
        </p>
      </div>
    </div>
  );
}
