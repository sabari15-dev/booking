export default function HotelPriceBreakdown() {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-4">
      <h3 className="font-semibold text-[#101828]">Price Breakdown</h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Room Charges (2 nights)</span>
          <span>₹10,000</span>
        </div>
        <div className="flex justify-between">
          <span>Taxes & Fees</span>
          <span>₹2,000</span>
        </div>
        <div className="border-t pt-2 flex justify-between font-semibold">
          <span>Total</span>
          <span className="text-[#EF7D05]">₹12,000</span>
        </div>
      </div>

      <div className="text-xs text-[#6A7282]">
        Payment Status: <span className="text-green-600">Paid</span>
      </div>
    </div>
  );
}
