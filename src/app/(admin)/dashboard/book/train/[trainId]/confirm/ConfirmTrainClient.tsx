"use client";

import { useRouter } from "next/navigation";
import { Train } from "../../types";

/* HEADER */
import TrainDetailsHeader from "./components/TrainDetailsHeader";

/* LEFT */
import TrainJourneySummary from "./components/TrainJourneySummary";
import TrainAmenities from "../components/TrainAmenities";
import ImportantInfo from "../components/ImportantInfo";
import CancellationPolicy from "../components/CancellationPolicy";

/* RIGHT */
import SelectedEmployees from "./components/SelectedEmployees";
import ConfirmFareSummary from "./components/ConfirmFareSummary";
import WhyBookTrain from "./components/WhyBookTrain";
import DirectSuperAdminBooking from "./components/DirectSuperAdminBooking";
import AdminBookingFlow from "../../../components/AdminBookingFlow";
interface Props {
  train: Train;
}

export default function ConfirmTrainClient({ train }: Props) {
  const router = useRouter();

  /* ===== FARE CALC ===== */
  const baseFare = train.classes[0].price;
  const taxes = 500;
  const total = baseFare + taxes;

  const employees = [
    {
      id: "EMP-1234",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      department: "Engineering",
    },
    {
      id: "EMP-1235",
      name: "Michael Chen",
      email: "michael.chen@company.com",
      department: "Sales",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      {/* HEADER */}

      <AdminBookingFlow currentStep={3} />

      <TrainDetailsHeader
        from={train.from}
        to={train.to}
        date="November 2nd, 2025"
        totalFare={total * employees.length}
        perEmployeeFare={total}
        employeesCount={employees.length}
      />

      <div className="mt-6 grid grid-cols-12 gap-6">
        {/* LEFT */}
        <div className="col-span-8 space-y-6">
          <TrainJourneySummary train={train} />

          <TrainAmenities
            amenities={[
              { id: "meals", label: "Meals Included", available: true },
              { id: "bedding", label: "Bedding", available: true },
            ]}
          />

          <ImportantInfo
            items={[
              "Carry valid ID proof for ticket verification",
              "Arrive at station at least 30 minutes before departure",
              "Check platform number before boarding",
            ]}
          />

          <CancellationPolicy
            rules={[
              "Free cancellation up to 24 hours before departure",
              "50% refund between 24–12 hours before departure",
              "25% refund between 12–3 hours before departure",
              "No refund less than 3 hours before departure",
            ]}
          />
        </div>

        {/* RIGHT */}
        <div className="col-span-4 space-y-6">
          <SelectedEmployees employees={employees} />

          <ConfirmFareSummary
            baseFare={baseFare}
            taxes={taxes}
            total={total}
            onConfirm={() =>
              router.push(`/dashboard/book/train/${train.id}/success`)
            }
          />

          <WhyBookTrain />
          <DirectSuperAdminBooking />
        </div>
      </div>
    </div>
  );
}
