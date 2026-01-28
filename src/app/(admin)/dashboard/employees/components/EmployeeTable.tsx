import type { Employee } from "../data/employeesDB";
import EmployeeRow from "./EmployeeRow";

interface EmployeeTableProps {
  employees: Employee[];
}

export default function EmployeeTable({ employees }: EmployeeTableProps) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm border border-[#E4E7EC]">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          
          {/* TABLE HEADER */}
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-[#E4E7EC]">
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] whitespace-nowrap">
                Employee ID
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] whitespace-nowrap">
                Name
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] whitespace-nowrap">
                Contact
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] whitespace-nowrap">
                Department
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] whitespace-nowrap">
                Position
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] whitespace-nowrap">
                Bookings
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] whitespace-nowrap">
                Total Spent
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] whitespace-nowrap">
                Status
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-[#667085] text-right whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody className="bg-white">
            {employees.map((employee) => (
              <EmployeeRow key={employee.id} employee={employee} />
            ))}

            {employees.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-6 py-10 text-center text-sm text-[#98A2B3]"
                >
                  No employees found for the selected filters.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}
