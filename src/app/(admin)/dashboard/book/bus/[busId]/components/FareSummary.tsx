export default function FareSummary({ price }: { price: number }) {
  const serviceTax = 180;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 font-semibold">Fare Summary</h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Ticket Fare</span>
          <span>₹{price - serviceTax}</span>
        </div>

        <div className="flex justify-between">
          <span>Service Tax</span>
          <span>₹{serviceTax}</span>
        </div>

        <div className="flex justify-between font-semibold text-purple-600">
          <span>Total Amount</span>
          <span>₹{price}</span>
        </div>
      </div>

      <button
        className="
          mt-4 w-full rounded-lg bg-purple-500 py-2 text-white
          cursor-pointer hover:bg-purple-600 transition
        "
      >
        Continue to Book
      </button>
    </div>
  );
}
