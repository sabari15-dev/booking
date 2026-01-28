export default function NeedHelp() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">
        Need Help?
      </h3>

      <p className="text-sm text-slate-600">
        Contact our support team for any queries or assistance
      </p>

      <div className="space-y-2">
        <ActionButton icon="phone" text="Call Support" />
        <ActionButton icon="mail" text="Email Support" />
      </div>
    </div>
  );
}

/* ---------- Button ---------- */

function ActionButton({
  icon,
  text,
}: {
  icon: "phone" | "mail";
  text: string;
}) {
  return (
    <button className="flex items-center gap-3 w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 transition">
      {icon === "phone" ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.22131 11.045C9.359 11.1082 9.51411 11.1227 9.66111 11.086C9.8081 11.0492 9.9382 10.9636 10.03 10.843L10.2666 10.533C10.3908 10.3674 10.5519 10.233 10.737 10.1404C10.9222 10.0479 11.1263 9.99967 11.3333 9.99967H13.3333C13.6869 9.99967 14.0261 10.1402 14.2761 10.3902C14.5262 10.6402 14.6666 10.9794 14.6666 11.333V13.333C14.6666 13.6866 14.5262 14.0258 14.2761 14.2758C14.0261 14.5259 13.6869 14.6663 13.3333 14.6663C10.1507 14.6663 7.09847 13.4021 4.84803 11.1516C2.5976 8.90119 1.33331 5.84894 1.33331 2.66634C1.33331 2.31272 1.47379 1.97358 1.72384 1.72353C1.97389 1.47348 2.31302 1.33301 2.66665 1.33301H4.66665C5.02027 1.33301 5.35941 1.47348 5.60945 1.72353C5.8595 1.97358 5.99998 2.31272 5.99998 2.66634V4.66634C5.99998 4.87333 5.95179 5.07749 5.85922 5.26263C5.76665 5.44777 5.63224 5.60881 5.46665 5.73301L5.15465 5.96701"
            stroke="#0F172A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 3.33301L8.00608 7.15101C7.80268 7.26915 7.57164 7.33138 7.33641 7.33138C7.10119 7.33138 6.87015 7.26915 6.66675 7.15101L0.666748 3.33301"
            stroke="#0F172A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="0.666687"
            y="3.33301"
            width="13.3333"
            height="9.33333"
            rx="1.33333"
            stroke="#0F172A"
            strokeWidth="1.33333"
          />
        </svg>
      )}

      {text}
    </button>
  );
}
