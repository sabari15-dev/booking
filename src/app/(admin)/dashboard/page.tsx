import Image from "next/image";
import DashboardHeader from "../../components/admin/dashboard/DashboardHeader";
import DashboardSections from "@/app/components/admin/dashboard/DashboardSections";
import StatsCard from "../../components/admin/stats/StatsCard";
import ActionCard from "../../components/admin/Actions/ActionCards";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <DashboardHeader />

      {/* Stats Section */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="cursor-pointer transition hover:shadow-sm hover:-translate-y-px">
            <StatsCard
              icon={
                <Image src="/icons/user-icon.svg" alt="users" width={20} height={20} />
              }
              value={248}
              label="Total Employees"
            />
          </div>

          <div className="cursor-pointer transition hover:shadow-sm hover:-translate-y-px">
            <StatsCard
              icon={
                <Image src="/icons/pending-icon.svg" alt="pending" width={20} height={20} />
              }
              value={18}
              label="Pending Approvals"
            />
          </div>

          <div className="cursor-pointer transition hover:shadow-sm hover:-translate-y-px">
            <StatsCard
              icon={
                <Image src="/icons/approved-icon.svg" alt="approved" width={20} height={20} />
              }
              value={45}
              label="Approved Today"
            />
          </div>

          <div className="cursor-pointer transition hover:shadow-sm hover:-translate-y-px">
            <StatsCard
              icon={
                <Image src="/icons/rejected-icon.svg" alt="rejected" width={20} height={20} />
              }
              value={3}
              label="Rejected Today"
            />
          </div>
        </div>
      </section>

      {/* Action Cards Section */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="cursor-pointer transition hover:shadow-md hover:-translate-y-0.5">
            <ActionCard
              icon={
                <Image src="/icons/pending-icon.svg" alt="pending" width={24} height={24} />
              }
              badge="18 Pending"
              badgeColor="bg-[#F59E0B]"
              title="Approval Requests"
              description="Review and approve pending booking requests"
              buttonText="View Requests"
            />
          </div>

          <div className="cursor-pointer transition hover:shadow-md hover:-translate-y-0.5">
            <ActionCard
              icon={
                <Image src="/icons/user-icon.svg" alt="employees" width={24} height={24} />
              }
              badge="248 Total"
              badgeColor="bg-[#16A9A7]"
              title="Employee Management"
              description="Manage employees and view their bookings"
              buttonText="Manage Employees"
            />
          </div>

          <div className="cursor-pointer transition hover:shadow-md hover:-translate-y-0.5">
            <ActionCard
              icon={
                <Image src="/icons/approved-icon.svg" alt="book" width={24} height={24} />
              }
              badge="Direct Book"
              badgeColor="bg-[#EF7D05]"
              title="Book for Employees"
              description="Create bookings for one or multiple employees"
              buttonText="Start Booking"
            />
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section>
        <DashboardSections />
      </section>
    </div>
  );
}
