"use client";

import { useRouter } from "next/navigation";
import { Hotel } from "../../types"; // adjust path if needed

export default function PriceSummary({ hotel }: { hotel: Hotel }) {
  const router = useRouter();

  const handleContinue = () => {
    router.push(
      `/dashboard/book/hotel/${hotel.id}/confirm`
    );
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="text-sm font-semibold mb-4">
        Price Summary
      </h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Room Charges (2 nights)</span>
          <span>₹{hotel.pricePerNight * 2}</span>
        </div>

        <div className="flex justify-between">
          <span>Taxes & Service</span>
          <span>₹450</span>
        </div>

        <div className="flex justify-between font-semibold pt-3 border-t">
          <span>Total Amount</span>
          <span className="text-[#0FB9B1]">
            ₹{hotel.pricePerNight * 2 + 450}
          </span>
        </div>
      </div>

      <button
        onClick={handleContinue}
        className="
          mt-4 w-full rounded-lg 
          bg-[#0FB9B1] py-2 
          text-white font-medium
          cursor-pointer
          transition-all duration-200
          hover:bg-[#0aa5a0]
          hover:shadow-md
          active:scale-[0.98]
        "
      >
        Continue to Book
      </button>


      <p className="mt-3 text-center text-xs text-[#6A7282]">
        Your admin must approve this booking
      </p>
    </div>
  );
}
