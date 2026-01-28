"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="
        inline-flex items-center gap-2
        text-sm font-medium text-[#4A5565]
        cursor-pointer
        transition-colors
        hover:text-[#101828]
      "
    >
      <img
        src="/icons/backArrow-icon.svg"
        alt="Back"
        className="h-4 w-4"
      />

      <span>Back to Search Results</span>
    </button>
  );
}
