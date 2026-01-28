import VisaCard from "./VisaCard";

type VisaResultsProps = {
  visas: any[];
};

export default function VisaResults({ visas }: VisaResultsProps) {
  return (
    <div>
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-base font-semibold text-[#0F172A]">
            Available Visa Services
          </p>
          <p className="text-xs text-gray-500">
            {visas.length} visa services found
          </p>
        </div>

        <select className="cursor-pointer rounded-md border border-gray-200 px-2 py-1 text-sm focus:outline-none">
          <option>Price: Low to High</option>
        </select>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {visas.map((visa) => (
          <VisaCard key={visa.id} {...visa} />
        ))}
      </div>
    </div>
  );
}
