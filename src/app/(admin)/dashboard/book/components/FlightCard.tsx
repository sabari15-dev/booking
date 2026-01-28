"use client";

import { useRouter } from "next/navigation";
import { Flight } from "../flight/types";
import FlightTimeline from "./FlightTimeline";

type HighlightTag = "budget" | "fastest";

interface FlightCardProps {
  flight: Flight & { tags?: HighlightTag[] };
}

export default function FlightCard({ flight }: FlightCardProps) {
  const router = useRouter();
  const tag = flight.tags?.[0];
  const isBudget = tag === "budget";

  return (
    <div
      className={`
        relative rounded-2xl bg-white p-5
        transition-all duration-300 ease-out
        cursor-pointer
        hover:-translate-y-1 hover:shadow-xl
        ${isBudget 
          ? "ring-1 ring-[#EF7D05]/70 shadow-orange-100" 
          : "shadow-sm"}
      `}
    >
      {/* BUDGET TAG (ONLY FOR BUDGET FLIGHTS) */}
      {isBudget && (
        <span className="absolute -top-2 left-4 rounded-full bg-[#EF7D05] px-2.5 py-0.5 text-xs font-medium text-white shadow-sm">
          Budget Friendly
        </span>
      )}

      {/* MAIN ROW */}
      <div className="flex items-center justify-between gap-6 py-10">
        {/* LEFT – AIRLINE */}
        <div className="flex items-center gap-3 min-w-[200px]">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF7ED]">
            <img
              src="/icons/airplane-orange.svg"
              className="h-5 w-5"
              alt=""
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#0F172A]">
              {flight.airline}
            </p>
            <p className="text-xs text-[#6A7282]">
              {flight.airlineCode}
            </p>
          </div>
        </div>

        {/* CENTER – TIMELINE */}
        <FlightTimeline
          departureTime={flight.segments[0].departureTime}
          departureCode={flight.segments[0].from}
          arrivalTime={flight.segments[0].arrivalTime}
          arrivalCode={flight.segments[0].to}
          duration={flight.segments[0].duration}
          stops={flight.stops}
        />

        {/* RIGHT – PRICE & ACTIONS */}
        <div className="text-right min-w-[170px]">
          <p className="text-2xl font-bold text-[#EF7D05]">
            ₹{flight.price.toLocaleString()}
          </p>
          <p className="text-xs text-[#6A7282] mb-2">
            {flight.fareType}
          </p>

          <div className="flex flex-col gap-2">
            <button
              onClick={() =>
                router.push(`/dashboard/book/flight/${flight.id}`)
              }
              className="
                rounded-lg border border-[#EF7D05]
                px-4 py-1.5 text-sm font-medium text-[#EF7D05]
                transition-all
                hover:bg-[#FFF7ED] hover:shadow-sm
                active:scale-95
              "
            >
              View Details
            </button>

            <button
              onClick={() =>
                router.push(`/dashboard/book/step2?flightId=${flight.id}`)
              }
              className="
                rounded-lg bg-[#EF7D05]
                px-4 py-2 text-sm font-medium text-white
                transition-all
                hover:bg-[#e06f00] hover:shadow-md
                active:scale-95
              "
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="my-4 h-px bg-[#E5E7EB]" />

      {/* FOOTER */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4 text-[#4A5565]">
          <div className="flex items-center gap-1">
            <img src="/icons/star.svg" className="h-4 w-4" />
            <span className="font-medium">{flight.rating}</span>
          </div>

          <div className="flex gap-2">
            <img src="/icons/baggage.svg" className="h-4 w-4" />
            <img src="/icons/refund.svg" className="h-4 w-4" />
          </div>
        </div>

        {flight.seatsLeft <= 8 && (
          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-[#C10007]">
            Only {flight.seatsLeft} seats left
          </span>
        )}
      </div>
    </div>
  );
}
