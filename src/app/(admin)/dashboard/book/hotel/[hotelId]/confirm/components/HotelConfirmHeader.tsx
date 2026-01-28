export default function HotelConfirmHeader({
    hotelName,
    dateLabel,
    totalFare,
    employeesCount,
  }: {
    hotelName: string;
    dateLabel: string;
    totalFare: number;
    employeesCount: number;
  }) {
    return (
      <div className="flex items-start justify-between">
        {/* LEFT */}
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Hotel Details
          </h1>
          <p className="text-sm text-slate-500">
            {hotelName} → {dateLabel}
          </p>
        </div>
  
        {/* RIGHT */}
        <div className="text-right space-y-1">
          <p className="text-sm text-slate-500">Total Fare</p>
          <p className="text-2xl font-bold text-[#EF7D05]">
            ₹{totalFare}
          </p>
          <p className="text-xs text-slate-400">
            ₹{totalFare} × {employeesCount} employees
          </p>
        </div>
      </div>
    );
  }
  