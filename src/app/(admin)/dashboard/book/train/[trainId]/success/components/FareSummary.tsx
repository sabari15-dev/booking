"use client";

interface Props {
  baseFare: number;
  taxes: number;
  total: number;
}

export default function FareSummary({
  baseFare,
  taxes,
  total,
}: Props) {
  return (
    <div className="rounded-xl border bg-white p-6">
      <h3 className="mb-4 font-semibold">Price Breakdown</h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Base Fare</span>
          <span>₹{baseFare}</span>
        </div>

        <div className="flex justify-between">
          <span>GST & Charges</span>
          <span>₹{taxes}</span>
        </div>

        <div className="border-t pt-2 flex justify-between font-semibold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>
    </div>
  );
}
