import VisaSearchBar from "./components/VisaSearchBar";
import VisaFilters from "./components/VisaFilters";
import VisaResults from "./components/VisaResults";
import { visas } from "./mockVisas";

export default function VisaPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-[#0F172A]">
        Visa Services
      </h1>
      <p className="mt-1 text-sm text-gray-500">
        Apply for travel visas for business trips
      </p>

      {/* Search Bar */}
      <VisaSearchBar />

      {/* Main Layout */}
      <div className="mt-6 grid grid-cols-[260px_1fr] gap-6">
        <VisaFilters />
        <VisaResults visas={visas} />
      </div>
    </div>
  );
}
