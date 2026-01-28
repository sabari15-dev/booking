"use client";

export default function FilterContainer({
  title = "Filters",
  onClear,
  children,
}: {
  title?: string;
  onClear?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="sticky top-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">{title}</h3>

        {onClear && (
          <button
            onClick={onClear}
            className="text-sm font-medium text-orange-600 hover:text-orange-700"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">{children}</div>
    </div>
  );
}
