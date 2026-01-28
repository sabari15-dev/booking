"use client";

import { useRouter } from "next/navigation";
import { Hotel } from "../types";

const TAG_STYLES: Record<string, string> = {
  "budget-friendly": "bg-green-500",
  "best-value": "bg-purple-500",
  recommended: "bg-teal-500",
  "top-rated": "bg-orange-500",
};

export default function HotelCard({ hotel }: { hotel: Hotel }) {
  const router = useRouter();
  const tag = hotel.tags?.[0];

  return (
    <div
      className={`
        relative h-[210px] rounded-2xl bg-white p-4
        cursor-pointer transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        ${tag ? "ring-2 ring-[#EF7D05]" : "ring-1 ring-gray-200"}
      `}
    >
      {/* TAG */}
      {tag && (
        <span
          className={`
            absolute -top-2 left-4 h-5 px-3
            flex items-center rounded-full
            text-xs font-medium leading-[1.33333em] text-white
            ${TAG_STYLES[tag]}
          `}
        >
          {tag.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
        </span>
      )}

      <div className="flex justify-between items-start gap-3 h-full">
        {/* LEFT IMAGE — CENTERED */}
        <div className="flex items-center h-full">
          <div className="shrink-0 w-[120px] h-[120px] rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden relative">
            <svg
              width="48"
              height="59"
              viewBox="0 0 48 59"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[43px] h-[53px]"
            >
              <path
                d="M40 2.6665H7.99996C5.05444 2.6665 2.66663 5.05432 2.66663 7.99984V50.6665C2.66663 53.612 5.05444 55.9998 7.99996 55.9998H40C42.9455 55.9998 45.3333 53.612 45.3333 50.6665V7.99984C45.3333 5.05432 42.9455 2.6665 40 2.6665Z"
                stroke="#99A1AF"
                strokeWidth="5.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* CENTER */}
        <div className="flex flex-1 flex-col items-start gap-1">
          <div className="flex items-center w-full h-7">
            <p className="text-[#0F172A] font-inter text-lg font-semibold leading-[1.55556em]">
              {hotel.name}
            </p>
          </div>

          <div className="flex items-center gap-2 w-full h-[21px]">
            <p className="text-[#4A5565] font-inter text-sm">
              📍 {hotel.location}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full h-[21px]">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>
                  {i < Math.floor(hotel.rating) ? "★" : "☆"}
                </span>
              ))}
            </div>
            <p className="text-[#4A5565] text-sm">
              ({hotel.reviews} reviews)
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-2">
            {hotel.amenities.map((a) => (
              <span
                key={a}
                className="bg-teal-500 text-white text-xs px-2.5 py-1 rounded-md"
              >
                {a}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-0.5 mt-2">
            <p className="text-[#4A5565] text-sm">
              {hotel.roomType}
            </p>
            {hotel.distanceFromCenter && (
              <p className="text-[#6A7282] text-xs">
                {hotel.distanceFromCenter}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col items-end justify-between h-full">
          <div className="text-right">
            <p className="text-[#EF7D05] text-2xl font-bold">
              ₹{hotel.pricePerNight.toLocaleString()}
            </p>
            {hotel.originalPrice && (
            <p className="text-[#6A7282] font-inter text-sm font-normal leading-[1.42857em] text-right">
                ₹{hotel.originalPrice.toLocaleString()} / per night
            </p>
            )}
          </div>
          <button
            onClick={() =>
              router.push(`/dashboard/book/hotel/${hotel.id}`)
            }
            className="px-4 py-2 rounded-[10px] bg-[#EF7D05] text-white text-sm hover:bg-[#e06f00]"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
