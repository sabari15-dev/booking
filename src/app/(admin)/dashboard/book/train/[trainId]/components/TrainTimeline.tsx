interface TrainTimelineProps {
  departureTime: string;
  departureCode: string;
  departureCity: string;
  departureTerminal: string;

  arrivalTime: string;
  arrivalCode: string;
  arrivalCity: string;
  arrivalTerminal: string;

  duration: string;
}

export default function TrainTimeline({
  departureTime,
  departureCode,
  departureCity,
  departureTerminal,
  arrivalTime,
  arrivalCode,
  arrivalCity,
  arrivalTerminal,
  duration,
}: TrainTimelineProps) {
  return (
    <div className="relative flex w-full items-start justify-between">
      {/* LEFT */}
      <div className="w-1/3">
        <p className="text-[30px] font-bold text-[#0F172A] leading-[1.2em]">
          {departureTime}
        </p>

        <p className="mt-2 text-lg text-[#101828]">
          {departureCity}
        </p>

        <p className="text-sm text-[#6A7282]">
          {departureCode}
        </p>

        <p className="text-xs text-[#94A3B8]">
          {departureTerminal}
        </p>
      </div>

      {/* CENTER */}
      <div className="flex w-1/3 flex-col items-center">
        <p className="text-sm text-[#6A7282]">
          {duration}
        </p>

        <div className="relative my-2 h-px w-full bg-[#E5E7EB]">
          {/* Train Icon */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-2">
            <img
              src="/icons/train-indigo.svg"
              alt="Train"
              className="h-4 w-4"
            />
          </div>
        </div>

        <p className="text-xs text-[#94A3B8]">
          Daily
        </p>
      </div>

      {/* RIGHT */}
      <div className="w-1/3 text-right">
        <p className="text-[30px] font-bold text-[#0F172A] leading-[1.2em]">
          {arrivalTime}
        </p>

        <p className="mt-2 text-lg text-[#101828]">
          {arrivalCity}
        </p>

        <p className="text-sm text-[#6A7282]">
          {arrivalCode}
        </p>

        <p className="text-xs text-[#94A3B8]">
          {arrivalTerminal}
        </p>
      </div>
    </div>
  );
}
