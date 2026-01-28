export default function HotelDetailsLoading() {
  return (
    <div className="grid grid-cols-12 gap-6 pt-6 animate-pulse">
      {/* Left skeleton */}
      <div className="col-span-8 space-y-6">
        <div className="h-40 rounded-2xl bg-gray-100" />
        <div className="h-32 rounded-2xl bg-gray-100" />
        <div className="h-32 rounded-2xl bg-gray-100" />
      </div>

      {/* Right skeleton */}
      <div className="col-span-4">
        <div className="h-48 rounded-2xl bg-gray-100" />
      </div>
    </div>
  );
}
