"use client";

import { useRouter } from "next/navigation";
import { FareBreakup } from "../../types";

interface FareSummaryProps {
  fare: FareBreakup[];
  trainId: string;
}

export default function FareSummary({ fare, trainId }: FareSummaryProps) {
  const router = useRouter();

  const total = fare.reduce((s, f) => s + f.amount, 0);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold text-[#0F172A]">
        Fare Summary
      </h3>

      <div className="space-y-3 text-sm text-[#475569]">
        {fare.map((f, i) => (
          <div key={i} className="flex justify-between">
            <span>{f.label}</span>
            <span>₹{f.amount}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between font-semibold text-[#6366F1]">
        <span>Total Amount</span>
        <span>₹{total}</span>
      </div>

      {/* CONTINUE TO BOOK */}
      <button
        onClick={() =>
          router.push(`/dashboard/book/train/${trainId}/confirm`)
        }
        className="mt-4 w-full cursor-pointer rounded-lg bg-indigo-500 py-2 text-sm font-medium text-white transition hover:bg-indigo-600 active:scale-95"
      >
        Continue to Book
      </button>

      <p className="mt-2 text-center text-xs text-[#94A3B8]">
        Your admin must approve this booking
      </p>
    </div>
  );
}
