"use client";

import { useRouter } from "next/navigation";

interface Props {
  bookingId: string;
}

export default function TrainSuccessHeader({ bookingId }: Props) {
  const router = useRouter();

  return (
    <div className="space-y-4">

      {/* BACK */}
      <button
        onClick={() => router.back()}
        className="
          flex items-center gap-2
          text-sm text-[#4A5565]
          cursor-pointer
          transition-colors
          hover:text-[#0F172A]
        "
      >
        <img
          src="/icons/arrow-left.svg"
          alt="back"
          className="h-4 w-4"
        />
        Back to Bookings
      </button>

      {/* TITLE + ACTIONS */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#0F172A]">
            Booking Details
          </h1>
          <p className="text-sm text-[#6A7282]">
            Booking ID: {bookingId}
          </p>
        </div>

        <div className="flex gap-2">
          <ActionButton icon="download.svg" label="Download Ticket" />
          <ActionButton icon="print.svg" label="Print" />
          <ActionButton icon="share.svg" label="Share" />
        </div>
      </div>
    </div>
  );
}

function ActionButton({
  icon,
  label,
}: {
  icon: string;
  label: string;
}) {
  return (
    <button
      className="
        flex items-center gap-2
        rounded-lg border border-[#E2E8F0]
        px-3 py-2
        text-sm text-[#0F172A]
        cursor-pointer
        transition
        hover:bg-[#F8FAFC]
      "
    >
      <img
        src={`/icons/${icon}`}
        alt={label}
        className="h-4 w-4"
      />
      {label}
    </button>
  );
}
