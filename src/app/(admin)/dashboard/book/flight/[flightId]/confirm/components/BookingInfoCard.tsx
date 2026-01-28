export default function BookingInfoCard() {
    return (
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
        <h3 className="text-sm font-semibold text-[#0F172A]">
          Booking Information
        </h3>
  
        <div className="mt-4 space-y-3 text-sm text-[#4A5565]">
          <div className="flex justify-between">
            <span>Booked By</span>
            <span className="font-medium text-[#0F172A]">
              Rajesh Kumar
            </span>
          </div>
  
          <div className="flex justify-between">
            <span>Department</span>
            <span className="font-medium text-[#0F172A]">
              Engineering
            </span>
          </div>
  
          <div className="flex justify-between">
            <span>Booking Date</span>
            <span className="font-medium text-[#0F172A]">
              Dec 1, 2025
            </span>
          </div>
  
          <div className="flex justify-between">
            <span>Approved By</span>
            <span className="font-medium text-[#0F172A]">
              Manager – Amit Sharma
            </span>
          </div>
        </div>
      </div>
    );
  }
  