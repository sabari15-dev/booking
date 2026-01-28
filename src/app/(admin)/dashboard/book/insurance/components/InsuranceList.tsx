import { mockInsurances } from "../data/mockInsurances";
import InsuranceCard from "./InsuranceCard";

export default function InsuranceList() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        {mockInsurances.length} plans found
      </p>

      {mockInsurances.map((plan) => (
        <InsuranceCard key={plan.id} plan={plan} />
      ))}
    </div>
  );
}
