export default function VisaSearchBar() {
  return (
    <div className="mt-6 rounded-xl bg-white px-6 py-5 shadow-sm">
      {/* Top Row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Destination Country */}
        <div>
          <p className="mb-1 text-xs font-medium text-gray-500">
            Destination Country
          </p>
          <input
            placeholder="Enter country name"
            className="
              w-full rounded-md border border-gray-200
              px-3 py-2 text-sm text-[#0F172A]
              placeholder:text-gray-400
              focus:border-orange-400 focus:outline-none
            "
          />
        </div>

        {/* Visa Type */}
        <div>
          <p className="mb-1 text-xs font-medium text-gray-500">
            Visa Type
          </p>
          <select
            className="
              w-full cursor-pointer rounded-md
              border border-gray-200
              px-3 py-2 text-sm text-[#0F172A]
              focus:border-orange-400 focus:outline-none
            "
          >
            <option>Business Visa</option>
            <option>Tourist Visa</option>
            <option>Student Visa</option>
          </select>
        </div>

        {/* Travel Date */}
        <div>
          <p className="mb-1 text-xs font-medium text-gray-500">
            Travel Date
          </p>
          <input
            type="date"
            className="
              w-full cursor-pointer rounded-md
              border border-gray-200
              px-3 py-2 text-sm text-[#0F172A]
              focus:border-orange-400 focus:outline-none
            "
          />
        </div>
      </div>

      {/* Button Row */}
      <div className="mt-4">
        <button
          className="
            cursor-pointer
            rounded-md bg-[#EF7D05]
            px-5 py-2.5 text-sm font-medium text-white
            hover:bg-[#e06f04]
            active:scale-95 transition
          "
        >
          Search Visa Services
        </button>
      </div>
    </div>
  );
}
