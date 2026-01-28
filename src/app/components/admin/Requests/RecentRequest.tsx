// RecentRequests.tsx
export default function RecentRequests() {
  const requests = [
    {
      initials: "SJ",
      name: "Sarah Johnson",
      empId: "EMP-1234",
      route: "Mumbai → Delhi",
      date: "Dec 18, 2025",
      timeAgo: "2 hours ago",
      price: "₹8,500",
      tag: "Flight",
      tagColor: "bg-[#FFEDD5] text-[#EF7D05]",
    },
    {
      initials: "MC",
      name: "Michael Chen",
      empId: "EMP-1235",
      route: "Taj Palace, Bangalore",
      date: "Dec 20–22, 2025",
      timeAgo: "5 hours ago",
      price: "₹15,000",
      tag: "Hotel",
      tagColor: "bg-[#E0EFFF] text-[#1D8FF2]",
    },
    {
      initials: "PS",
      name: "Priya Sharma",
      empId: "EMP-1236",
      route: "Bangalore → Chennai",
      date: "Dec 19, 2025",
      timeAgo: "1 day ago",
      price: "₹6,200",
      tag: "Flight",
      tagColor: "bg-[#FFEDD5] text-[#EF7D05]",
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E4E7EC] p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[#101828] font-semibold text-lg">
          Recent Approval Requests
        </h2>

        <button className="text-[#EF7D05] text-sm font-medium flex items-center gap-1">
          View All →
        </button>
      </div>

      {/* List */}
      <div className="space-y-4">
        {requests.map((r, i) => (
          <div
            key={i}
            className="flex items-center justify-between bg-[#F9FAFB] p-4 rounded-xl"
          >
            {/* Left */}
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-linear-to-b from-[#EF7D05] to-[#16A9A7] flex items-center justify-center text-white font-semibold">
                {r.initials}
              </div>

              {/* Name + Route */}
              <div>
                <p className="text-[#101828] font-semibold text-sm">{r.name}</p>
                <p className="text-[#6A7282] text-xs">{r.empId}</p>
                <p className="text-[#364153] text-sm mt-1">{r.route}</p>
                <p className="text-[#99A1AF] text-xs">{r.timeAgo}</p>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col items-end">
              <span
                className={`text-[10px] px-2 py-1 rounded-full ${r.tagColor}`}
              >
                {r.tag}
              </span>

              <p className="text-[#101828] font-semibold text-sm mt-2">
                {r.price}
              </p>
              <p className="text-[#6A7282] text-xs">{r.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
