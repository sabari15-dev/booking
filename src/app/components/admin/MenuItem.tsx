"use client";

interface MenuItemProps {
  label: string;
  onClick?: () => void;
}

export default function MenuItem({ label, onClick }: MenuItemProps) {
  return (
    <button
      onClick={onClick}
      className="
        w-full text-left px-4 py-2 
        text-sm text-[#0F172A] 
        hover:bg-gray-100 
        transition
      "
    >
      {label}
    </button>
  );
}
