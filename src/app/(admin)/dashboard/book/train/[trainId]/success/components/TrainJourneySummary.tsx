"use client";

import { Train } from "../../../types";

interface Props {
  train: Train;
}

export default function TrainJourneySummary({ train }: Props) {
  const cls = train.classes[0];

  return (
    <div className="rounded-xl border bg-white p-6">
      <h3 className="mb-4 font-semibold text-slate-900">
        Journey Details
      </h3>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-lg font-semibold">{train.departureTime}</p>
          <p className="text-sm text-slate-500">{train.from}</p>
        </div>

        <div className="text-center text-sm text-slate-500">
          {train.duration}
          <br />
          <span className="text-green-600">Express</span>
        </div>

        <div className="text-right">
          <p className="text-lg font-semibold">{train.arrivalTime}</p>
          <p className="text-sm text-slate-500">{train.to}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-slate-500">Train Number</p>
          <p>{train.number}</p>
        </div>

        <div>
          <p className="text-slate-500">Class</p>
          <p>{cls.classCode}</p>
        </div>

        <div>
          <p className="text-slate-500">Seats</p>
          <p>{cls.availableSeats}</p>
        </div>
      </div>
    </div>
  );
}
