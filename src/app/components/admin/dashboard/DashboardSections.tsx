import RecentRequests from "../Requests/RecentRequest";
import TopTravelers from "../Travellers/TopTravelers";

export default function DashboardSections() {
  return (
    <div className="pt-2 lg:pt-4 xl:pt-2 grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
      <RecentRequests />
      <TopTravelers />
    </div>
  );
}
