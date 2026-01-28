export default function HotelLoading() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="h-[170px] animate-pulse rounded-2xl bg-gray-100"
        />
      ))}
    </div>
  );
}
