"use client";

import Image from "next/image";

interface ContinueButtonProps {
  disabled?: boolean;
  onClick?: () => void;
}

export default function ContinueButton({
  disabled = false,
  onClick,
}: ContinueButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-all
        ${disabled
          ? "cursor-not-allowed bg-[#EF7D05]/50"
          : "cursor-pointer bg-[#EF7D05] hover:bg-[#d66f04] hover:shadow-md active:scale-95"
        }`}
    >
      Continue

      {/* Arrow Icon */}
      <Image
        src="/icons/rightArrow-white.svg"
        alt="Continue"
        width={12}
        height={12}
        className={`transition-transform ${
          disabled ? "" : "group-hover:translate-x-0.5"
        }`}
      />
    </button>
  );
}
