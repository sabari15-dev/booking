"use client";

interface FareSummaryProps {
  baseFare: number;
  fuelSurcharge: number;
  taxes: number;
  total: number;
  onContinue?: () => void;
}

export default function FareSummary({
  baseFare,
  fuelSurcharge,
  taxes,
  total,
  onContinue,
}: FareSummaryProps) {
  return (
    <div className="w-full rounded-xl border border-[#E5E7EB] bg-white p-6">
      <h3 className="text-lg font-semibold text-[#0F172A]">
        Fare Summary
      </h3>

      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between text-[#4A5565]">
          <span>Base Fare</span>
          <span className="font-medium text-[#0F172A]">
            ₹{baseFare.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between text-[#4A5565]">
          <span>Fuel Surcharge</span>
          <span className="font-medium text-[#0F172A]">
            ₹{fuelSurcharge.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between text-[#4A5565]">
          <span>Taxes & Fees</span>
          <span className="font-medium text-[#0F172A]">
            ₹{taxes.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="my-4 h-px w-full bg-[#E5E7EB]" />

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[#0F172A]">
          Total Amount
        </span>
        <span className="text-xl font-bold text-[#EF7D05]">
          ₹{total.toLocaleString()}
        </span>
      </div>

      {onContinue && (
        <button
          onClick={onContinue}
          className="mt-5 w-full rounded-lg bg-[#EF7D05] py-2.5 text-sm font-medium text-white hover:bg-[#e06f00]"
        >
          Continue to Book
        </button>
      )}

      <p className="mt-3 text-center text-xs text-[#6A7282]">
        Your admin must approve this booking
      </p>
    </div>
  );
}
