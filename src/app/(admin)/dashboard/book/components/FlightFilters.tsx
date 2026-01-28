export default function FlightFilters() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <p className="mb-3 text-sm font-semibold text-gray-900">Filters</p>

      <div className="space-y-3">
        <div className="text-sm text-gray-600">Price Range</div>
        <div className="text-sm text-gray-600">Airlines</div>
        <div className="text-sm text-gray-600">Stops</div>
        <div className="text-sm text-gray-600">Departure Time</div>
      </div>
    </div>
  );
}
