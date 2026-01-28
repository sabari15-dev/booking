"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function InsuranceHeader() {
  const router = useRouter();

  return (
    <div className="flex items-start gap-3">
      <button
        type="button"
        onClick={() => router.back()}
        className="mt-1 cursor-pointer hover:opacity-80 active:scale-95 transition"
      >
        <Image
          src="/icons/backArrow-icon.svg"
          alt="Back"
          width={18}
          height={18}
        />
      </button>

      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          Travel Insurance
        </h1>
        <p className="text-sm text-slate-500">
          Protect your journey with comprehensive coverage
        </p>
      </div>
    </div>
  );
}
