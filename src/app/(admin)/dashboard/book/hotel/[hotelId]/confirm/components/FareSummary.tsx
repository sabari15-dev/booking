"use client";

export default function FareSummary({
  baseFare,
  taxes,
  employeesCount,
  onConfirm,
}: {
  baseFare: number;
  taxes: number;
  employeesCount: number;
  onConfirm: () => void;
}) {
  const total = baseFare + taxes;

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[#101828] mb-4">
        Fare Summary
      </h3>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-[#4A5565]">
          <span>Base Fare</span>
          <span>₹{baseFare}</span>
        </div>

        <div className="flex justify-between text-[#4A5565]">
          <span>Taxes & Fees</span>
          <span>₹{taxes}</span>
        </div>

        <div className="border-t pt-3 flex justify-between font-semibold">
          <span>Total Amount</span>
          <span className="text-[#EF7D05]">₹{total}</span>
        </div>

        <p className="text-xs text-[#6A7282] text-center">
          ₹{Math.round(total / employeesCount)} per employee × {employeesCount} employees
        </p>
      </div>

      <button
        onClick={onConfirm}
        className="mt-4 w-full rounded-lg bg-[#EF7D05] py-2 text-sm font-medium text-white hover:bg-[#d66f04] cursor-pointer"
      >
        Continue to Book
      </button>

      <p className="mt-2 text-center text-xs text-[#6A7282]">
        Your admin must approve this booking
      </p>
    </div>
  );
}
