"use client";

interface WalletFiltersProps {
  selectedTransactionType: string;
  setSelectedTransactionType: (value: string) => void;

  selectedDateRange: string;
  setSelectedDateRange: (value: string) => void;

  selectedCategories: string[];
  toggleCategory: (value: string) => void;

  transactionTypes: { label: string; value: string }[];
  dateRanges: { label: string; value: string }[];
  categories: string[];
}

export default function WalletFilters({
  selectedTransactionType,
  setSelectedTransactionType,

  selectedDateRange,
  setSelectedDateRange,

  selectedCategories,
  toggleCategory,

  transactionTypes,
  dateRanges,
  categories,
}: WalletFiltersProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-6 shadow-sm animate-fadeIn">
      {/* Title */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Filters</h3>

        <button
          onClick={() => {
            setSelectedTransactionType("all");
            setSelectedDateRange("30");
            selectedCategories.forEach((c) => toggleCategory(c));
          }}
          className="text-sm text-orange-600 hover:text-orange-700 font-medium"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-6">

        {/* Transaction Type */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Transaction Type</h4>

          <div className="space-y-2">
            {transactionTypes.map((type) => (
              <label key={type.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="transaction-type"
                  value={type.value}
                  checked={selectedTransactionType === type.value}
                  onChange={(e) => setSelectedTransactionType(e.target.value)}
                  className="w-4 h-4 text-orange-500"
                />
                <span className="text-sm text-gray-700">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Date Range</h4>

          <div className="relative">
            <select
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 appearance-none"
            >
              {dateRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>

            {/* Chevron icon */}
            <img
              src="/icons/chevron-down.svg"
              className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none"
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Category</h4>

          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                  className="w-4 h-4 text-orange-500"
                />
                <span className="text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
