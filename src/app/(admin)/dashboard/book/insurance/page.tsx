import InsuranceHeader from "./components/InsuranceHeader";
import InsuranceSearchBar from "./components/InsuranceSearchBar";
import InsuranceFilters from "./components/InsuranceFilters";
import InsuranceList from "./components/InsuranceList";

export default function InsurancePage() {
  return (
    <div className="space-y-6">
      <InsuranceHeader />
      <InsuranceSearchBar />

      <div className="flex gap-6">
        <InsuranceFilters />
        <div className="flex-1">
          <InsuranceList />
        </div>
      </div>
    </div>
  );
}
