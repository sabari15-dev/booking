export default function PassengerDetails() {
    return (
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <h3 className="text-sm font-semibold text-[#0F172A] mb-4">
          Passenger Details
        </h3>
  
        <div className="grid grid-cols-2 gap-4 text-sm text-[#4A5565]">
          <div>
            <p className="text-xs text-[#6A7282]">Name</p>
            <p>Rajesh Kumar</p>
          </div>
  
          <div>
            <p className="text-xs text-[#6A7282]">Email</p>
            <p>rajesh.kumar@company.com</p>
          </div>
  
          <div>
            <p className="text-xs text-[#6A7282]">Phone</p>
            <p>+91 98765 43210</p>
          </div>
  
          <div>
            <p className="text-xs text-[#6A7282]">Seat</p>
            <p>12A</p>
          </div>
        </div>
      </div>
    );
  }
  