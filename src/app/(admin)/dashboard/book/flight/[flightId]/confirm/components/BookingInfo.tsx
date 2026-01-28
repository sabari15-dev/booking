export default function BookingInfo() {
    return (
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <h3 className="text-sm font-semibold text-[#0F172A] mb-4">
          Booking Information
        </h3>
  
        <div className="space-y-3 text-sm text-[#4A5565]">
          <div className="flex justify-between">
            <span>Booking ID</span>
            <span className="font-medium">BK001234</span>
          </div>
  
          <div className="flex justify-between">
            <span>Booked By</span>
            <span>Rajesh Kumar</span>
          </div>
  
          <div className="flex justify-between">
            <span>Department</span>
            <span>Sales</span>
          </div>
  
          <div className="flex justify-between">
            <span>Payment Status</span>
            <span className="text-green-600 font-medium">Paid</span>
          </div>
        </div>
      </div>
    );
  }
  