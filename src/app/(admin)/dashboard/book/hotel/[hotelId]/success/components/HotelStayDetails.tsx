export default function HotelStayDetails() {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-4">
      <h3 className="font-semibold text-[#101828]">Hotel Details</h3>

      <div>
        <p className="font-medium">The Grand Oberoi</p>
        <p className="text-sm text-[#6A7282]">
          123 MG Road, New Delhi
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-[#6A7282]">Check-in</p>
          <p className="font-medium">Dec 15, 2025 – 2:00 PM</p>
        </div>
        <div>
          <p className="text-[#6A7282]">Check-out</p>
          <p className="font-medium">Dec 17, 2025 – 11:00 AM</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-[#6A7282]">Room Type</p>
          <p className="font-medium">Deluxe Room</p>
        </div>
        <div>
          <p className="text-[#6A7282]">Guests</p>
          <p className="font-medium">2 Adults</p>
        </div>
        <div>
          <p className="text-[#6A7282]">Nights</p>
          <p className="font-medium">2 Nights</p>
        </div>
      </div>
    </div>
  );
}
