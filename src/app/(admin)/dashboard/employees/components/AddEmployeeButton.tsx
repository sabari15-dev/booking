"use client";

import Image from "next/image";

interface AddEmployeeButtonProps {
  onClick?: () => void;
}

export default function AddEmployeeButton({ onClick }: AddEmployeeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        cursor-pointer
        inline-flex items-center gap-2.5
        rounded-full
        bg-[#F28A02]
        px-5 py-2.5
        text-sm font-medium text-white
        shadow-md
        hover:bg-[#e07800]
        hover:shadow-lg hover:-translate-y-0.5
        active:scale-95
        transition-all duration-200
      "
    >
      <span className="flex items-center justify-center w-5 h-5">
        <Image
          src="/icons/addEmployee-icon.svg"
          alt="Add employee"
          width={18}
          height={18}
        />
      </span>

      <span>Add Employee</span>
    </button>
  );
}
