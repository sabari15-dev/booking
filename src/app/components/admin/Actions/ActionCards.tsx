"use client";

import { useRouter } from "next/navigation";
import React from "react";

interface ActionCardProps {
  icon: React.ReactNode;
  badge?: string;
  badgeColor?: string;
  title: string;
  description: string;
  buttonText: string;
}

export default function ActionCard({
  icon,
  badge,
  badgeColor,
  title,
  description,
  buttonText,
}: ActionCardProps) {

  const router = useRouter();

  const handleClick = () => {
    if (buttonText === "Start Booking") {
      router.push("/dashboard/book");
      return;
    }
    if (buttonText === "View Requests") {
      router.push("/admin/dashboard/requests");
      return;
    }
    if (buttonText === "Manage Employees") {
      router.push("/admin/dashboard/employees");
      return;
    }
  };

  return (
  <div className="bg-white border border-[#E4E7EC] rounded-2xl shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow h-[300px] w-full">
      {/* Icon + Badge */}
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#FFF7ED]">
          {icon}
        </div>

        {badge && (
          <span className={`text-[10px] px-2 py-1 rounded-full text-white font-medium ${badgeColor}`}>
            {badge}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-[#101828] font-semibold text-lg">{title}</h3>

      {/* Description */}
      <p className="text-[#4A5565] text-sm mt-1">{description}</p>

      {/* CTA */}
      <button
        onClick={handleClick}
        className="text-[#EF7D05] text-sm font-medium mt-4 flex items-center gap-2"
      >
        {buttonText}
        <span>→</span>
      </button>
    </div>
  );
}
