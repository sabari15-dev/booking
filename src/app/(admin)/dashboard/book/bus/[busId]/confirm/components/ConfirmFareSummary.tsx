"use client";

interface ConfirmFareSummaryProps {
  baseFare: number;
  fuelSurcharge: number;
  taxes: number;
  total: number;
  onConfirm?: () => void;
}

export default function ConfirmFareSummary({
  baseFare,
  fuelSurcharge,
  taxes,
  total,
  onConfirm,
}: ConfirmFareSummaryProps) {
  return (
    <div className="w-full rounded-xl border border-[#E5E7EB] bg-white p-6">
      <h3 className="text-lg font-semibold text-[#0F172A]">
        Fare Summary
      </h3>

      {/* Fare breakup */}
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

      {/* Total */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[#0F172A]">
          Total Amount
        </span>
        <span className="text-xl font-bold text-[#EF7D05]">
          ₹{total.toLocaleString()}
        </span>
      </div>

      {/* CTA – rendered only when handler exists (hydration-safe) */}
      {onConfirm && (
        <button
          onClick={onConfirm}
          className="mt-5 w-full rounded-lg bg-[#EF7D05] py-2.5 text-sm font-medium text-white transition hover:bg-[#e06f00] active:scale-95"
        >
          Confirm Booking
        </button>
      )}

      <p className="mt-3 text-center text-xs text-[#6A7282]">
        Booking will be confirmed immediately
      </p>
    </div>
  );
}
