"use client";

import { useRouter } from "next/navigation";

interface BusFareSummaryProps {
  price: number;
  busId: string;
}

export default function BusFareSummary({
  price,
  busId,
}: BusFareSummaryProps) {
  const router = useRouter();

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
      <h3 className="text-sm font-semibold text-[#0F172A]">
        Fare Summary
      </h3>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-[#4A5565]">Total Fare</span>
        <span className="text-lg font-bold text-[#0F172A]">
          ₹{price.toLocaleString()}
        </span>
      </div>

      <button
        onClick={() =>
          router.push(`/dashboard/book/bus/${busId}/confirm`)
        }
        className="mt-4 w-full rounded-lg bg-purple-500 py-2 text-white font-medium hover:bg-purple-600 active:scale-95"
      >
        Continue to Book
      </button>

      <p className="mt-3 text-center text-xs text-[#6A7282]">
        Prices are inclusive of taxes
      </p>
    </div>
  );
}
