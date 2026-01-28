export default function Loading() {
  return (
    <div className="w-full pt-6">
      <div className="grid grid-cols-12 gap-6 animate-pulse">
        {/* Left Skeleton */}
        <div className="col-span-8 space-y-4">
          <div className="h-32 rounded-xl bg-gray-200" />
          <div className="h-24 rounded-xl bg-gray-200" />
          <div className="h-24 rounded-xl bg-gray-200" />
          <div className="h-24 rounded-xl bg-gray-200" />
        </div>

        {/* Right Skeleton */}
        <div className="col-span-4">
          <div className="h-48 rounded-xl bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
