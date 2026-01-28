import Image from "next/image";
import type { Employee } from "../data/employeesDB";

interface EmployeeStatsProps {
  employees: Employee[];
}

export default function EmployeeStats({ employees }: EmployeeStatsProps) {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.status === "Active").length;
  const departments = new Set(employees.map((e) => e.department)).size;
  const totalBookings = employees.reduce((sum, e) => sum + e.totalTrips, 0);

  const cardBase =
    "flex items-center gap-4 rounded-2xl bg-white px-6 py-5 shadow-[0_2px_6px_rgba(0,0,0,0.04)] border border-[#E4E7EC] transition hover:shadow-md";

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total Employees */}
      <div className={cardBase}>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF4E5]">
          <Image
            src="/icons/total-employee.svg"
            alt="Total employees"
            width={22}
            height={22}
          />
        </div>
        <div>
          <p className="text-xs font-medium text-[#6A7282]">
            Total Employees
          </p>
          <p className="mt-1 text-2xl font-semibold text-[#101828]">
            {totalEmployees}
          </p>
        </div>
      </div>

      {/* Active Employees */}
      <div className={cardBase}>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFDF5]">
          <Image
            src="/icons/active-employee.svg"
            alt="Active employees"
            width={12}
            height={12}
          />
        </div>
        <div>
          <p className="text-xs font-medium text-[#6A7282]">
            Active Employees
          </p>
          <p className="mt-1 text-2xl font-semibold text-[#101828]">
            {activeEmployees}
          </p>
        </div>
      </div>

      {/* Departments */}
      <div className={cardBase}>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF4FF]">
          <Image
            src="/icons/departments.svg"
            alt="Departments"
            width={12}
            height={12}
          />
        </div>
        <div>
          <p className="text-xs font-medium text-[#6A7282]">Departments</p>
          <p className="mt-1 text-2xl font-semibold text-[#101828]">
            {departments}
          </p>
        </div>
      </div>

      {/* Total Bookings */}
      <div className={cardBase}>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF7ED]">
          <Image
            src="/icons/total-booking.svg"
            alt="Total bookings"
            width={12}
            height={12}
          />
        </div>
        <div>
          <p className="text-xs font-medium text-[#6A7282]">
            Total Bookings
          </p>
          <p className="mt-1 text-2xl font-semibold text-[#101828]">
            {totalBookings}
          </p>
        </div>
      </div>
    </div>
  );
}
