"use client";

import { useRouter } from "next/navigation";

/* ================= DATA ================= */
import { useBuses } from "../../useBuses";
import { Bus } from "../../types";

/* ================= HEADER ================= */
import BusDetailsHeader from "./components/BusDetailsHeader";

/* ================= LEFT ================= */
import BusJourneySummary from "./components/BusJourneySummary";
import Amenities from "../components/Amenities";
import ImportantInfo from "../components/ImportantInfo";
import CancellationPolicy from "../components/CancellationPolicy";

/* ================= RIGHT ================= */
import SelectedEmployees from "./components/SelectedEmployees";
import ConfirmFareSummary from "./components/ConfirmFareSummary";
import WhyBookThisBus from "../components/WhyBookThisBus";
import DirectSuperAdminBooking from "./components/DirectSuperAdminBooking";

import AdminBookingFlow from "../../../components/AdminBookingFlow";

interface Props {
  busId: string;
}

export default function ConfirmBusClient({ busId }: Props) {
  const router = useRouter();
  const { buses, isLoading } = useBuses();

  if (isLoading) {
    return (
      <div className="py-10 text-center text-sm text-gray-500">
        Loading bus details…
      </div>
    );
  }

  const bus = buses.find((b: Bus) => b.id === busId);
  if (!bus) {
    return (
      <div className="py-10 text-center text-sm text-red-500">
        Bus not found
      </div>
    );
  }

  /* ===== Fare calculation ===== */
  const baseFare = bus.price;
  const taxes = Math.round(baseFare * 0.1);
  const total = baseFare + taxes;

  /* ===== TEMP selected employees ===== */
  const selectedEmployees = [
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
      {/* ===== HEADER ===== */}

      <AdminBookingFlow currentStep={3} />

      <BusDetailsHeader
        bus={bus}
        totalFare={total}
        employeeCount={selectedEmployees.length}
      />

      {/* ===== GRID ===== */}
      <div className="mt-6 grid grid-cols-12 gap-6">
        {/* ================= LEFT COLUMN ================= */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <BusJourneySummary bus={bus} />

          <Amenities amenities={bus.amenities} />

          <ImportantInfo
            items={[
              "Arrive at boarding point at least 15 minutes early",
              "Carry ticket and a valid government-issued ID",
              "Limited luggage space available",
            ]}
          />

          <CancellationPolicy
            items={[
              "Free cancellation up to 24 hours before departure",
              "50% refund between 24–12 hours before departure",
              "25% refund between 12–3 hours before departure",
              "No refund less than 3 hours before departure",
            ]}
          />
        </div>

        {/* ================= RIGHT COLUMN ================= */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <SelectedEmployees employees={selectedEmployees} />

          {/* ✅ THIS IS THE KEY FIX */}
          <ConfirmFareSummary
            baseFare={baseFare}
            fuelSurcharge={0}
            taxes={taxes}
            total={total}
            onConfirm={() =>
              router.push(
                `/dashboard/book/bus/${bus.id}/success`
              )
            }
          />

          <WhyBookThisBus />
          <DirectSuperAdminBooking />
        </div>
      </div>
    </div>
  );
}
