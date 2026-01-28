export default function InstantConfirmationNote() {
    return (
      <div className="mt-4 w-full rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
        <div className="flex items-start gap-3">
          {/* ICON */}
          <img
            src="/icons/circled-tick.svg"
            alt="Info"
            className="h-5 w-5 mt-0.5 shrink-0"
          />
  
          {/* CONTENT */}
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#101828]">
              Booking Confirmation
            </p>
  
            <p className="text-sm text-[#4A5565] leading-5">
              Once confirmed, booking details and hotel voucher will be shared
              with all selected employees via email.
            </p>
          </div>
        </div>
      </div>
    );
  }
  