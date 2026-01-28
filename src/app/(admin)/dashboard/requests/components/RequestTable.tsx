"use client";

import RequestRow from "../../requests/components/RequestRow";

export default function RequestTable() {
  const rows = [
    {
      id: "REQ-001",
      initials: "SJ",
      name: "Sarah Johnson",
      empId: "EMP-1234",
      typeIcon: "flight",
      type: "Flight",
      route: "Mumbai → Delhi",
      time: "10:30 AM",
      travelDate: "Dec 18, 2025",
      amount: "₹8,500",
      requested: "2 hours ago",
      status: "Pending",
    },
    {
      id: "REQ-002",
      initials: "MC",
      name: "Michael Chen",
      empId: "EMP-1235",
      typeIcon: "hotel",
      type: "Hotel",
      route: "Taj Palace → Bangalore",
      time: "2 Nights",
      travelDate: "Dec 20–22, 2025",
      amount: "₹15,000",
      requested: "5 hours ago",
      status: "Pending",
    },
    {
      id: "REQ-003",
      initials: "PS",
      name: "Priya Sharma",
      empId: "EMP-1236",
      typeIcon: "flight",
      type: "Flight",
      route: "Bangalore → Chennai",
      time: "6:00 AM",
      travelDate: "Dec 19, 2025",
      amount: "₹6,200",
      requested: "1 day ago",
      status: "Pending",
    },
    {
      id: "REQ-004",
      initials: "RV",
      name: "Rahul Verma",
      empId: "EMP-1237",
      typeIcon: "train",
      type: "Train",
      route: "Delhi → Jaipur",
      time: "2:30 PM",
      travelDate: "Dec 21, 2025",
      amount: "₹1,800",
      requested: "1 day ago",
      status: "Pending",
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white mt-6 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-[#F9FAFB] text-[#667085] text-xs font-medium">
          <tr>
            <th className="px-6 py-3">Request ID</th>
            <th className="px-6 py-3">Employee</th>
            <th className="px-6 py-3">Type</th>
            <th className="px-6 py-3">Route</th>
            <th className="px-6 py-3">Travel Date</th>
            <th className="px-6 py-3">Amount</th>
            <th className="px-6 py-3">Requested</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((item) => (
            <RequestRow key={item.id} item={item} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
