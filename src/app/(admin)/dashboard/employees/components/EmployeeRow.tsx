"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import type { Employee } from "../data/employeesDB";

interface EmployeeRowProps {
  employee: Employee;
}

export default function EmployeeRow({ employee }: EmployeeRowProps) {
  const router = useRouter();

  const handleRowClick = () => {
    router.push(`/dashboard/employees/${employee.id}`);
  };

  const statusClasses =
    employee.status === "Active"
      ? "bg-[#ECFDF5] text-[#16A9A7]"
      : "bg-[#F9FAFB] text-[#6A7282]";

  return (
    <tr
      onClick={handleRowClick}
      className="cursor-pointer border-t border-[#F2F4F7] text-sm hover:bg-[#F8FAFC] transition-colors"
    >
      {/* Employee ID */}
      <td className="px-5 py-4 font-medium text-[#101828] whitespace-nowrap">
        {employee.id}
      </td>

      {/* Avatar + Name */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center 
                          rounded-full bg-linear-to-br 
                          from-[#EF7D05] to-[#16A9A7] 
                          text-xs font-semibold text-white shadow-sm">
            {employee.initials}
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-[#101828]">
              {employee.name}
            </span>
            <span className="text-xs text-[#6A7282]">
              Joined {employee.joined}
            </span>
          </div>
        </div>
      </td>

      {/* Contact */}
      <td className="px-5 py-4">
        <div className="flex flex-col gap-1 text-xs text-[#4B5563]">
          <div className="flex items-center gap-1.5">
            <Image src="/icons/message-Icon.svg" alt="email" width={14} height={14} />
            <span>{employee.email}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Image src="/icons/phone-Icon.svg" alt="phone" width={14} height={14} />
            <span>{employee.phone}</span>
          </div>
        </div>
      </td>

      {/* Department */}
      <td className="px-5 py-4 text-sm text-[#364153] whitespace-nowrap">
        {employee.department}
      </td>

      {/* Position */}
      <td className="px-5 py-4 text-sm text-[#364153] whitespace-nowrap">
        {employee.position}
      </td>

      {/* Bookings */}
      <td className="px-5 py-4 text-sm text-[#364153] whitespace-nowrap">
        {employee.totalTrips}
      </td>

      {/* Total Spent */}
      <td className="px-5 py-4 text-sm font-medium text-[#101828] whitespace-nowrap">
        {employee.totalSpent}
      </td>

      {/* Status Badge */}
      <td className="px-5 py-4">
        <span
          className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium ${statusClasses}`}
        >
          {employee.status}
        </span>
      </td>

      {/* Actions */}
      <td className="px-5 py-4 text-right" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => router.push(`/dashboard/employees/${employee.id}`)}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#EF7D05] hover:text-[#c46603]"
        >
          <Image src="/icons/eye-Icon.svg" alt="View" width={14} height={14} />
          <span>View</span>
        </button>
      </td>
    </tr>
  );
}
