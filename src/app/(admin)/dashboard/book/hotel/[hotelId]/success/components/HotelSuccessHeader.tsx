export default function HotelSuccessHeader({
    bookingId,
  }: {
    bookingId: string;
  }) {
    return (
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-[#6A7282]">Back to Bookings</p>
          <h1 className="text-2xl font-bold text-[#101828]">
            Booking Details
          </h1>
          <p className="text-sm text-[#6A7282]">
            Booking ID: {bookingId}
          </p>
        </div>
  
        <div className="flex gap-3">
          <button className="btn-secondary">Download Ticket</button>
          <button className="btn-secondary">Print</button>
          <button className="btn-secondary">Share</button>
        </div>
      </div>
    );
  }
  