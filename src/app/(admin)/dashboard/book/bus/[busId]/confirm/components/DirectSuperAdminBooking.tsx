"use client";

export default function DirectSuperAdminBooking() {
  return (
    <div className="w-full rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] p-5">
      <div className="mb-2 flex items-center gap-2">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>

        <h4 className="text-sm font-semibold text-[#065F46]">
          Direct Super Admin Booking
        </h4>
      </div>

      <p className="text-sm text-[#047857] leading-relaxed">
        This booking will be confirmed immediately without
        requiring approval. All selected employees will be
        notified via email.
      </p>
    </div>
  );
}
