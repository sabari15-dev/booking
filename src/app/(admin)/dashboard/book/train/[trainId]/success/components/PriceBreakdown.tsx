export default function PriceBreakdown({ items }: { items: { label: string; amount: number }[] }) {
  const total = items.reduce((s, i) => s + i.amount, 0);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="font-semibold mb-4">Price Breakdown</h3>

      {items.map((i) => (
        <div key={i.label} className="flex justify-between text-sm mb-2">
          <span>{i.label}</span>
          <span>₹{i.amount}</span>
        </div>
      ))}

      <div className="flex justify-between font-medium mt-3">
        <span>Total</span>
        <span className="text-indigo-600">₹{total}</span>
      </div>
    </div>
  );
}
