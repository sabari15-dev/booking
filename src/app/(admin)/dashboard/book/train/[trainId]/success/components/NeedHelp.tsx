export default function NeedHelp() {
  return (
    <div
      className="
        w-full
        rounded-2xl
        bg-white
        border border-[#E2E8F0]
        p-6
        flex flex-col
        gap-4
      "
    >
      {/* TITLE */}
      <h3 className="text-[#0F172A] text-lg font-semibold">
        Need Help?
      </h3>

      {/* DESCRIPTION */}
      <p className="text-[#4A5565] text-sm leading-5">
        Contact our support team for any queries or assistance
      </p>

      {/* ACTIONS */}
      <div className="flex flex-col gap-2 pt-2">
        
        {/* CALL SUPPORT */}
        <button
          className="
            w-full
            h-9
            flex items-center gap-3
            rounded-lg
            border border-[#E2E8F0]
            bg-[#FAFBFC]
            px-4
            text-sm font-medium text-[#0F172A]
            hover:bg-[#F1F5F9]
          "
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M9.22125 11.045C9.35894 11.1082 9.51405 11.1227 9.66105 11.086C9.80804 11.0492 9.93814 10.9636 10.0299 10.843L10.2666 10.533C10.3908 10.3674 10.5518 10.233 10.737 10.1404C10.9221 10.0479 11.1263 9.99967 11.3333 9.99967H13.3333C13.6869 9.99967 14.026 10.1402 14.2761 10.3902C14.5261 10.6402 14.6666 10.9794 14.6666 11.333V13.333C14.6666 13.6866 14.5261 14.0258 14.2761 14.2758C14.026 14.5259 13.6869 14.6663 13.3333 14.6663C10.1507 14.6663 7.09841 13.4021 4.84797 11.1516C2.59753 8.90119 1.33325 5.84894 1.33325 2.66634C1.33325 2.31272 1.47373 1.97358 1.72378 1.72353C1.97382 1.47348 2.31296 1.33301 2.66659 1.33301H4.66659C5.02021 1.33301 5.35935 1.47348 5.60939 1.72353C5.85944 1.97358 5.99992 2.31272 5.99992 2.66634V4.66634"
              stroke="#0F172A"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Call Support
        </button>

        {/* EMAIL SUPPORT */}
        <button
          className="
            w-full
            h-9
            flex items-center gap-3
            rounded-lg
            border border-[#E2E8F0]
            bg-[#FAFBFC]
            px-4
            text-sm font-medium text-[#0F172A]
            hover:bg-[#F1F5F9]
          "
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M14 4L8 8L2 4"
              stroke="#0F172A"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="2"
              y="3"
              width="12"
              height="10"
              rx="2"
              stroke="#0F172A"
              strokeWidth="1.33333"
            />
          </svg>
          Email Support
        </button>

      </div>
    </div>
  );
}
