"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function AddEmployeePopup({
  onClose,
}: {
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("");
  const [position, setPosition] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <>
      {/* DARK OVERLAY */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 animate-fadeIn"
        onClick={onClose}
      />

      {/* POPUP */}
      <div
        className="
          fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[95%] max-w-xl bg-white rounded-xl shadow-[0_8px_35px_rgba(0,0,0,0.18)]
          z-50 p-8 animate-scaleIn
        "
      >
        {/* HEADER */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-[20px] font-semibold text-[#101828]">
              Add New Employee
            </h2>
            <p className="text-sm text-[#6A7282] mt-1">
              Enter the details of the new employee to add them to the system.
            </p>
          </div>

          {/* CLOSE ICON */}
          <button
            onClick={onClose}
            className="
              p-1.5 rounded-full transition-all
              hover:bg-gray-100 hover:scale-105 active:scale-95
            "
          >
            <Image
              src="/icons/x-icon.svg"
              width={18}
              height={18}
              alt="close"
              className="opacity-80 hover:opacity-100 transition"
            />
          </button>
        </div>

        {/* FORM */}
        <div className="space-y-5">
          {/* NAME */}
          <div>
            <label className="block text-sm text-[#344054] mb-1">
              Full Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="
                w-full border border-gray-300 rounded-lg px-3 py-2.5
                text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500
              "
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm text-[#344054] mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john.doe@company.com"
              className="
                w-full border border-gray-300 rounded-lg px-3 py-2.5
                text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500
              "
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="block text-sm text-[#344054] mb-1">
              Phone Number
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="
                w-full border border-gray-300 rounded-lg px-3 py-2.5
                text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500
              "
            />
          </div>

          {/* DEPARTMENT */}
          <div>
            <label className="block text-sm text-[#344054] mb-1">
              Department
            </label>
            <div className="relative">
              <select
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                className="
                  w-full border border-gray-300 rounded-lg px-3 py-2.5
                  text-sm bg-white appearance-none
                  focus:ring-2 focus:ring-orange-500 focus:border-orange-500
                "
              >
                <option value="">Select department</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="HR">Human Resources</option>
                <option value="Sales">Sales</option>
                <option value="Finance">Finance</option>
              </select>

              {/* Chevron Icon */}
              <Image
                src="/icons/chevron-down.svg"
                alt="down"
                width={16}
                height={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60"
              />
            </div>
          </div>

          {/* POSITION */}
          <div>
            <label className="block text-sm text-[#344054] mb-1">
              Position
            </label>
            <input
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="Senior Developer"
              className="
                w-full border border-gray-300 rounded-lg px-3 py-2.5
                text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500
              "
            />
          </div>
        </div>

        {/* FOOTER BUTTONS */}
        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="
              px-5 py-2.5 rounded-lg border border-gray-300
              text-gray-700 text-sm hover:bg-gray-100
              active:scale-95 transition
            "
          >
            Cancel
          </button>

          <button
            onClick={() => {
              alert("Employee added (demo)");
              onClose();
            }}
            className="
              px-6 py-2.5 rounded-lg bg-orange-500 text-white text-sm
              hover:bg-orange-600 active:scale-95 transition
              shadow-sm
            "
          >
            Add Employee
          </button>
        </div>
      </div>
    </>
  );
}
