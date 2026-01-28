interface Props {
  baseFare: number;
  taxes: number;
  serviceFee: number;
  total: number;
  paymentMethod: string;
  paymentStatus: "Paid" | "Pending";
}

export default function BusPriceBreakdown({
  baseFare,
  taxes,
  serviceFee,
  total,
  paymentMethod,
  paymentStatus,
}: Props) {
  return (
    <div className="flex flex-col gap-10 rounded-2xl border-[0.667px] border-[#E2E8F0] bg-white p-[25px]">

      {/* ===== TITLE ===== */}
      <div>
        <p className="text-[#0F172A] text-lg font-semibold">
          Price Breakdown
        </p>
      </div>

      {/* ===== PRICE ROWS ===== */}
      <div className="flex flex-col gap-3">

        <Row label="Ticket Fare" value={baseFare} />
        <Row label="Service Tax" value={taxes} />

        {serviceFee > 0 && (
          <Row label="Service Fee" value={serviceFee} />
        )}

        {/* DIVIDER */}
        <div className="h-px bg-[#E2E8F0]" />

        {/* TOTAL */}
        <div className="flex justify-between items-center">
          <p className="text-[#0F172A] text-sm font-normal">
            Total
          </p>
          <p className="text-[#8B5CF6] text-sm font-normal">
            ₹{total}
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="h-px bg-[#E2E8F0]" />

      {/* ===== PAYMENT INFO ===== */}
      <div className="flex flex-col gap-2">

        {/* STATUS */}
        <div className="flex justify-between items-center">
          <p className="text-[#4A5565] text-sm">
            Payment Status
          </p>

          <span
            className={`rounded-[10px] px-2 py-0.5 text-xs font-medium
              ${
                paymentStatus === "Paid"
                  ? "bg-[#DCFCE7] text-[#008236]"
                  : "bg-[#FEF3C7] text-[#92400E]"
              }
            `}
          >
            {paymentStatus}
          </span>
        </div>

        {/* PAYMENT METHOD */}
        <div className="flex items-center gap-2">
          <CardIcon />
          <p className="text-[#4A5565] text-sm">
            {paymentMethod}
          </p>
        </div>
      </div>

    </div>
  );
}

/* ===== ROW ===== */
function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between items-center">
      <p className="text-[#4A5565] text-sm">
        {label}
      </p>
      <p className="text-[#0F172A] text-sm">
        ₹{value}
      </p>
    </div>
  );
}

/* ===== CARD ICON ===== */
function CardIcon() {
  return (
    <svg
      width="15"
      height="11"
      viewBox="0 0 15 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.666"
        y="0.667"
        width="13.333"
        height="9.333"
        rx="1.5"
        stroke="#4A5565"
        strokeWidth="1.333"
      />
      <path
        d="M0.666 4.667H14"
        stroke="#4A5565"
        strokeWidth="1.333"
      />
    </svg>
  );
}
