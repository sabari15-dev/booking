export default function DashboardHeader() {
  return (
    <div className="space-y-2 lg:space-y-3 xl:space-y-2 pb-4 pt-6">
      <h1 className="text-[#101828] text-xl lg:text-2xl font-medium">
        Admin Dashboard
      </h1>

      <p className="text-[#4A5565] text-sm max-w-2xl">
        Manage employees, approve bookings, and track travel expenses
      </p>
    </div>
  );
}
