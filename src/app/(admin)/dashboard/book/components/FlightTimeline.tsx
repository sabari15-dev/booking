interface FlightTimelineProps {
  departureTime: string;
  departureCode: string;
  arrivalTime: string;
  arrivalCode: string;
  duration: string;
  stops: number;

  departureCity?: string;
  departureTerminal?: string;
  arrivalCity?: string;
  arrivalTerminal?: string;
}

export default function FlightTimeline({
  departureTime,
  departureCity,
  departureCode,
  departureTerminal,
  arrivalTime,
  arrivalCity,
  arrivalCode,
  arrivalTerminal,
  duration,
  stops,
}: FlightTimelineProps) {
  return (
    <div className="relative flex w-full items-start justify-between">
      {/* ================= LEFT ================= */}
      <div className="w-1/3">
        <p className="text-[30px] font-bold text-[#0F172A] leading-[1.2em]">
          {departureTime}
        </p>

        {departureCity && (
          <p className="mt-2 text-lg text-[#101828]">
            {departureCity}
          </p>
        )}

        <p className="text-sm text-[#6A7282]">
          {departureCode}
        </p>

        {departureTerminal && (
          <p className="text-sm text-[#4A5565]">
            {departureTerminal}
          </p>
        )}
      </div>

      {/* ================= CENTER ================= */}
      <div className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center">
        <p className="text-sm text-[#4A5565]">{duration}</p>

        <div className="relative mt-2 mb-1 w-60">
          <div className="h-px w-full bg-[#D1D5DC]" />

          <div className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF7ED]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.8667 12.8L10.6667 7.33333L13 5C14 4 14.3333 2.66667 14 2C13.3333 1.66667 12 2 11 3L8.66667 5.33333L3.2 4.13333C2.86667 4.06667 2.6 4.2 2.46667 4.46667L2.26667 4.8C2.13333 5.13333 2.2 5.46667 2.46667 5.66667L6 8L4.66667 10H2.66667L2 10.6667L4 12L5.33333 14L6 13.3333V11.3333L8 10L10.3333 13.5333C10.5333 13.8 10.8667 13.8667 11.2 13.7333L11.5333 13.6C11.8 13.4 11.9333 13.1333 11.8667 12.8Z"
                stroke="#EF7D05"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <p className="text-sm font-medium text-[#EF7D05]">
          {stops === 0 ? "Non-stop" : `${stops} Stop`}
        </p>
      </div>

      {/* ================= RIGHT ================= */}
      <div className="w-1/3 text-right">
        <p className="text-[30px] font-bold text-[#0F172A] leading-[1.2em]">
          {arrivalTime}
        </p>

        {arrivalCity && (
          <p className="mt-2 text-lg text-[#101828]">
            {arrivalCity}
          </p>
        )}

        <p className="text-sm text-[#6A7282]">
          {arrivalCode}
        </p>

        {arrivalTerminal && (
          <p className="text-sm text-[#4A5565]">
            {arrivalTerminal}
          </p>
        )}
      </div>
    </div>
  );
}
