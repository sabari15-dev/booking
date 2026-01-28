export default function WhyBookThisHotel() {
  const points = [
    "Prime location in city center",
    "Excellent customer ratings",
    "Free breakfast included",
    "Free cancellation available",
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="text-sm font-semibold mb-3">
        Why Book This Hotel?
      </h3>

      <ul className="space-y-2 text-sm text-gray-600">
        {points.map((p) => (
          <li key={p}>✔ {p}</li>
        ))}
      </ul>
    </div>
  );
}
