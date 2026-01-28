"use client";

interface Props {
  baseFare: number;
  taxes: number;
  total: number;
  onConfirm: () => void;
}

export default function ConfirmFareSummary({
  baseFare,
  taxes,
  total,
  onConfirm,
}: Props) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-5">

      {/* HEADER */}
      <h3 className="text-lg font-semibold text-[#101828]">
        Fare Summary
      </h3>

      {/* BREAKDOWN */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-[#4A5565]">
          <span>Base Fare</span>
          <span className="text-[#101828]">₹{baseFare}</span>
        </div>

        <div className="flex justify-between text-[#4A5565]">
          <span>Taxes & Fees</span>
          <span className="text-[#101828]">₹{taxes}</span>
        </div>

        <div className="border-t pt-3 flex justify-between font-semibold">
          <span className="text-[#101828]">Total Amount</span>
          <span className="text-[#EF7D05]">₹{total}</span>
        </div>

        <p className="text-xs text-[#6A7282] text-center">
          ₹{total / 2} per employee × 2 employees
        </p>
      </div>

      {/* CTA */}
      <button
        onClick={onConfirm}
        className="
          w-full rounded-lg bg-[#EF7D05]
          py-3 text-sm font-medium text-white
          transition hover:bg-[#d96f04]
        "
      >
        Continue to Book
      </button>

      {/* FOOTNOTE */}
      <p className="text-xs text-[#6A7282] text-center">
        Your admin must approve this booking
      </p>
    </div>
  );
}
