import RequestStats from "./components/RequestStats";
import RequestFilters from "./components/RequestFilters";
import RequestTable from "./components/RequestTable";

export default function BookingApprovalRequestsPage() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-[28px] font-extrabold text-[#101828] tracking-[-0.02em]">
          Booking Approval Requests
        </h1>
        <p className="text-sm text-[#4A5565]">
          Review and approve employee booking requests
        </p>
      </div>

      <RequestStats />

      <RequestFilters />

      <RequestTable />

    </div>
  );
}
