"use client";

import { useRouter } from "next/navigation";

export default function ConfirmBookingCard({ busId }: { busId: string }) {
  const router = useRouter();

  return (
    <div className="rounded-xl border bg-white p-6">
      <h2 className="text-lg font-semibold mb-4">
        Review & Confirm Booking
      </h2>

      <button
        onClick={() =>
          router.push(
            `/dashboard/book/bus/${busId}/success`
          )
        }
        className="mt-6 w-full rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 active:scale-95"
      >
        Confirm Booking
      </button>
    </div>
  );
}
