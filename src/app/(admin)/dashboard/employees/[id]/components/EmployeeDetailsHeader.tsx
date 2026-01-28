"use client";

import Image from "next/image";
import type { Employee } from "../../data/employeesDB";

interface EmployeeDetailsHeaderProps {
  employee: Employee;
}

export default function EmployeeDetailsHeader({
  employee,
}: EmployeeDetailsHeaderProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
      <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
        {/* LEFT — Profile Info */}
        <div className="flex items-start gap-4 sm:gap-5 w-full lg:flex-1">
          {/* Avatar */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#EF7D05] to-[#16A9A7] flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-md shrink-0">
            {employee.initials}
          </div>

          {/* Name + contact */}
          <div className="flex-1 min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
              {employee.name}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-5">
              {employee.role}
            </p>

            {/* Contact grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/icons/message-Icon.svg"
                  alt="email"
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <span className="truncate">{employee.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/icons/phone-Icon.svg"
                  alt="phone"
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <span>{employee.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/icons/suitcase-Icon.svg"
                  alt="department"
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <span>{employee.department}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/icons/callendar.svg"
                  alt="joined"
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <span>Joined {employee.joined}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Status + Stats */}
        <div className="w-full lg:w-auto flex flex-col items-start lg:items-end gap-4 sm:gap-5">
          {/* Status badge */}
          <div className="px-3 py-1.5 rounded-full text-xs font-medium self-start lg:self-end
            bg-teal-50 text-teal-700 border border-teal-100">
            {employee.status}
          </div>

          {/* Stats cards */}
          <div className="w-full lg:w-auto">
            <div className="flex flex-row gap-3 sm:gap-4 mb-3 sm:mb-4">
              {/* Total Trips */}
              <div className="flex-1 lg:flex-none bg-orange-50 px-6 sm:px-8 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-center lg:min-w-[120px]">
                <p className="text-2xl sm:text-3xl font-bold text-orange-700">
                  {employee.totalTrips}
                </p>
                <p className="text-xs text-gray-600 mt-1">Total Trips</p>
              </div>

              {/* Pending Trips */}
              <div className="flex-1 lg:flex-none bg-teal-50 px-6 sm:px-8 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-center lg:min-w-[120px]">
                <p className="text-2xl sm:text-3xl font-bold text-teal-700">
                  {employee.pendingTrips}
                </p>
                <p className="text-xs text-gray-600 mt-1">Pending</p>
              </div>
            </div>

            {/* Total Spent */}
            <div className="flex justify-stretch lg:justify-end">
              <div className="flex-1 lg:flex-none bg-sky-50 px-8 sm:px-10 py-5 sm:py-6 rounded-xl sm:rounded-2xl text-center lg:min-w-[260px]">
                <p className="text-2xl sm:text-3xl font-bold text-sky-700">
                  {employee.totalSpent}
                </p>
                <p className="text-xs text-gray-600 mt-1">Total Spent</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
