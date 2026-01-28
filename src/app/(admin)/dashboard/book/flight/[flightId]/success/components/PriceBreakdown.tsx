type PriceBreakdownProps = {
  baseFare: number;
  taxes: number;
  seatFee: number;
  total: number;
  paymentMethod?: string;
  paymentStatus?: "Paid" | "Pending";
};

export default function PriceBreakdown({
  baseFare,
  taxes,
  seatFee,
  total,
  paymentMethod = "Corporate Card",
  paymentStatus = "Paid",
}: PriceBreakdownProps) {
  return (
    <div className="flex p-[25px] flex-col gap-10 rounded-2xl border-[0.667px] border-[#E2E8F0] bg-white w-full">
      {/* Title */}
      <div className="flex items-center h-[25px]">
        <p className="text-[#0F172A] font-inter text-lg font-semibold leading-[1.4em]">
          Price Breakdown
        </p>
      </div>

      {/* Price Rows */}
      <div className="flex flex-col gap-3 w-full">
        <Row label="Base Fare" value={`₹${baseFare.toLocaleString()}`} />
        <Row label="Taxes & Fees" value={`₹${taxes.toLocaleString()}`} />
        <Row label="Seat Selection" value={`₹${seatFee.toLocaleString()}`} />

        <div className="flex flex-col gap-3">
          <div className="h-[1px] bg-[#E2E8F0]" />
          <div className="flex justify-between">
            <p className="text-[#0F172A] text-sm font-normal">Total</p>
            <p className="text-[#EF7D05] text-sm font-normal">
              ₹{total.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-[1px] bg-[#E2E8F0]" />

      {/* Payment Info */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <p className="text-[#4A5565] text-sm">Payment Status</p>
          <span className="py-0.5 px-2 rounded-[10px] bg-[#DCFCE7] text-[#008236] text-xs font-medium">
            {paymentStatus}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <img
            src="/icons/credit-card.svg"
            alt="Payment Method"
            className="w-4 h-4"
          />
          <p className="text-[#4A5565] text-sm">{paymentMethod}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Helper ---------- */
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center h-[21px]">
      <p className="text-[#4A5565] text-sm">{label}</p>
      <p className="text-[#0F172A] text-sm">{value}</p>
    </div>
  );
}
