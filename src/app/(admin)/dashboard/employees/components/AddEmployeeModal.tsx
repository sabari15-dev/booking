"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface AddEmployeeModalProps {
  onClose: () => void;
}

export default function AddEmployeeModal({ onClose }: AddEmployeeModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  /* --- Outside Click to Close --- */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  return (
    <div
      className="
        fixed inset-0 bg-black/40 backdrop-blur-sm
        flex items-center justify-center
        z-50 animate-fadeIn
      "
    >
      {/* MODAL CARD */}
      <div
        ref={modalRef}
        className="
          bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl
          animate-slideUp
        "
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Add Employee</h2>
          <button onClick={onClose}>
            <Image src="/icons/close.svg" width={20} height={20} alt="close" />
          </button>
        </div>

        {/* FORM */}
        <form className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Full Name" placeholder="Enter full name" />
            <Input label="Employee ID" placeholder="EMP-1234" />
          </div>

          <Input label="Department" placeholder="e.g. Engineering" />
          <Input label="Email" placeholder="name@company.com" type="email" />
          <Input label="Phone Number" placeholder="+91 98765 43210" />

          {/* FOOTER BUTTONS */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="
                px-5 py-2.5 rounded-lg bg-[#F28A02]
                text-white font-medium shadow-md
                hover:bg-[#e07800] active:scale-95 transition-all
              "
            >
              Add Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* --- Reusable Input Component --- */
function Input({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="
          px-3 py-2 rounded-lg border border-gray-300
          focus:ring-2 focus:ring-orange-500 focus:border-orange-500
          text-sm transition-all
        "
      />
    </div>
  );
}
