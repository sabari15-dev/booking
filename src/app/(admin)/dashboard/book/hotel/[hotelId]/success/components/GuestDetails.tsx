export default function GuestDetails() {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-4">
        <h3 className="font-semibold text-[#101828]">Guest Details</h3>
  
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[#6A7282]">Name</p>
            <p className="font-medium">Rajesh Kumar</p>
          </div>
          <div>
            <p className="text-[#6A7282]">Age & Gender</p>
            <p className="font-medium">34 yrs, Male</p>
          </div>
  
          <div>
            <p className="text-[#6A7282]">Email</p>
            <p className="font-medium">rajesh@company.com</p>
          </div>
          <div>
            <p className="text-[#6A7282]">Phone</p>
            <p className="font-medium">+91 98765 43210</p>
          </div>
        </div>
      </div>
    );
  }
  