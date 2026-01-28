import { InsurancePlan } from "../types";
import Image from "next/image";
import Link from "next/link";

export default function InsuranceCard({ plan }: { plan: InsurancePlan }) {
  return (
    <div
      className={`relative rounded-2xl border bg-white px-6 py-5 ${
        plan.recommended
          ? "border-[#EF7D05] ring-1 ring-[#EF7D05]"
          : "border-slate-200"
      }`}
    >
      {/* Recommended Badge */}
      {plan.recommended && (
        <span className="absolute -top-3 left-6 rounded-full bg-[#EF7D05] px-3 py-1 text-xs font-medium text-white">
          Recommended
        </span>
      )}

      <div className="flex items-start justify-between">
        {/* ================= LEFT ================= */}
        <div className="flex w-[32%] gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100">
            <Image
              src="/icons/shield-icon.svg"
              alt="Insurance"
              width={22}
              height={22}
            />
          </div>

          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">
              {plan.provider}
            </p>

            <p className="text-sm font-medium text-slate-700 leading-tight">
              {plan.planName}
            </p>

            <div className="flex items-center gap-1 text-xs text-slate-500">
              <span>★</span>
              <span>{plan.rating}</span>
            </div>
          </div>
        </div>

        {/* ================= MIDDLE ================= */}
        <div className="w-[42%]">
          {/* Coverage + Duration */}
          <div className="mb-3 flex items-center gap-10 text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <Image
                src="/icons/coverage.png"
                alt="Coverage"
                width={16}
                height={16}
              />
              <div>
                <p className="text-xs text-slate-500">Coverage</p>
                <p className="font-medium">
                  ₹{plan.coverageAmount.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Image
                src="/icons/calendar.png"
                alt="Duration"
                width={16}
                height={16}
              />
              <div>
                <p className="text-xs text-slate-500">Duration</p>
                <p className="font-medium">{plan.durationDays} days</p>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <p className="mb-2 text-sm font-medium text-slate-900">
            Key Features:
          </p>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-700">
            {plan.benefits.slice(0, 6).map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-green-500 text-[10px] text-green-600">
                  ✓
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="flex w-[26%] flex-col items-end">
          <div className="text-right">
            <p className="text-xs text-slate-500">Premium</p>
            <p className="text-2xl font-bold text-[#EF7D05] leading-tight">
              ₹{plan.premium}
            </p>
            <p className="text-xs text-slate-500">
              for {plan.durationDays} days
            </p>
          </div>

          <Link
            href={`/dashboard/book/insurance/${plan.id}`}
            className="mt-4 w-[170px] rounded-lg bg-[#EF7D05] py-2.5 text-center text-sm font-semibold text-white hover:opacity-95"
          >
            Buy Now
          </Link>

          <button className="mt-2 w-[170px] rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Compare Plans
          </button>
        </div>
      </div>
    </div>
  );
}
