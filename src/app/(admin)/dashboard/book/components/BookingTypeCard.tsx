"use client";

import React from "react";

interface BookingTypeCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  selected?: boolean;
  onClick?: () => void;
}

export default function BookingTypeCard({
  icon,
  title,
  subtitle,
  selected = false,
  onClick,
}: BookingTypeCardProps) {
  const baseClass =
    "w-full rounded-2xl border-2 p-6 flex flex-col gap-3 text-left transition-all hover:border-[#EF7D05]/50";

  const selectedClass = selected
    ? "border-[#EF7D05] bg-[#FFF7ED]"
    : "border-[#E5E7EB] bg-white";

  return (
    <button onClick={onClick} className={`${baseClass} ${selectedClass}`}>
      {/* Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF7ED]">
        {icon}
      </div>

      {/* Title */}
      <p className="text-lg font-semibold text-[#101828]">
        {title}
      </p>

      {/* Subtitle */}
      <p className="text-sm leading-normal text-[#4A5565]">
        {subtitle}
      </p>
    </button>
  );
}
