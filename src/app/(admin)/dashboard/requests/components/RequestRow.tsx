"use client";

import EyeIcon from "../../../../../icons/EyeIcon";
import CheckCircleIcon from "../../../../../icons/CheckCircleIcon";
import XCircleIcon from "../../../../../icons/XCircleIcon";
import DotIcon from "../../../../../icons/DotIcon";

export default function RequestRow({ item }: any) {
  return (
    <tr className="border-b last:border-0 text-sm text-[#101828]">
      
      {/* Request ID */}
      <td className="px-6 py-4 font-medium">{item.id}</td>

      {/* Employee */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex items-center justify-center rounded-full bg-linear-to-b from-[#EF7D05] to-[#16A9A7] text-white font-semibold">
            {item.initials}
          </div>

          <div>
            <p className="font-medium">{item.name}</p>
            <p className="text-xs text-[#6A7282]">{item.empId}</p>
          </div>
        </div>
      </td>

      {/* Type */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">

          {/* Icon wrapper */}
          <span className="h-6 w-6 flex items-center justify-center rounded bg-[#F9FAFB]">
            {item.typeIcon === "flight" && <span>✈️</span>}
            {item.typeIcon === "hotel" && <span>🏨</span>}
            {item.typeIcon === "train" && <span>🚆</span>}
          </span>

          {item.type}
        </div>
      </td>

      {/* Route */}
      <td className="px-6 py-4">
        <div className="flex flex-col">
          <span>{item.route}</span>
          <span className="text-xs text-[#6A7282]">{item.time}</span>
        </div>
      </td>

      {/* Travel Date */}
      <td className="px-6 py-4">{item.travelDate}</td>

      {/* Amount */}
      <td className="px-6 py-4">{item.amount}</td>

      {/* Requested */}
      <td className="px-6 py-4 text-[#6A7282]">{item.requested}</td>

      {/* Status */}
      <td className="px-6 py-4">
        <span className="px-3 py-1 rounded-full bg-[#FEF3C7] text-[#F97316] text-xs font-medium">
          {item.status}
        </span>
      </td>

      {/* Actions */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-4 text-[#6A7282]">

          {/* View */}
          <EyeIcon className="h-4 w-4 cursor-pointer hover:text-[#101828]" />

          {/* Approve */}
          <CheckCircleIcon className="h-4 w-4 cursor-pointer hover:text-green-600" />

          {/* Reject */}
          <XCircleIcon className="h-4 w-4 cursor-pointer hover:text-red-500" />

          {/* More Options */}
          <DotIcon color="#6A7282" className="h-4 w-4 cursor-pointer" />
        </div>
      </td>
    </tr>
  );
}
