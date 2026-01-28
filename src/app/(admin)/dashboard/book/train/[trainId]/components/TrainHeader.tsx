import { TrainDetails } from "../../types";
import TrainTimeline from "./TrainTimeline";

export default function TrainHeader({ train }: { train: TrainDetails }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6">
      {/* Top Row */}
      <div className="flex items-center justify-between">
        {/* Train Info */}
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
            <img src="/icons/train-indigo.svg" className="h-6 w-6" alt="" />
          </div>

          <div>
            <p className="font-semibold text-[#0F172A]">{train.name}</p>
            <p className="text-sm text-[#6A7282]">{train.number}</p>
          </div>
        </div>

        {/* Price */}
        <div className="text-right">
          <p className="text-sm text-[#6A7282]">Total Fare</p>
          <p className="text-2xl font-bold text-[#6366F1]">
            ₹{train.fareSummary.reduce((s, f) => s + f.amount, 0)}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-6">
        <TrainTimeline
          departureTime={train.departureTime}
          departureCity="Mumbai"
          departureCode="CSTM"
          departureTerminal="Mumbai Junction"
          arrivalTime={train.arrivalTime}
          arrivalCity="Delhi"
          arrivalCode="NDLS"
          arrivalTerminal="Delhi Central"
          duration={train.duration}
        />
      </div>

      {/* Meta */}
      <div className="mt-6 grid grid-cols-4 gap-4 text-sm">
        <div>
          <p className="text-[#6A7282]">Class</p>
          <p className="font-medium">Sleeper</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Quota</p>
          <p className="font-medium">General</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Seats Available</p>
          <p className="font-medium">{train.classes[0].availableSeats}</p>
        </div>

        <div>
          <p className="text-[#6A7282]">Travel Date</p>
          <p className="font-medium">December 20th, 2025</p>
        </div>
      </div>
    </div>
  );
}
