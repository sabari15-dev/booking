import Image from "next/image";

type VisaCardProps = {
  country: string;
  visaType: string;
  rating: number;
  description: string;
  processingTime: string;
  validity: string;
  documents: number;
  tags: string[];
  price: string;
};

export default function VisaCard({
  country,
  visaType,
  rating,
  description,
  processingTime,
  validity,
  documents,
  tags,
  price,
}: VisaCardProps) {
  return (
    <div
      className="
        rounded-xl bg-white p-6 shadow-sm
        transition hover:-translate-y-1 hover:shadow-md
        active:scale-95
      "
    >
      <div className="flex justify-between gap-6">
        {/* ================= LEFT ================= */}
        <div className="flex gap-4">
          {/* Flag */}
          <Image
            src="/icons/usa.svg"
            alt={country}
            width={36}
            height={24}
            className="mt-1"
          />

          <div>
            <p className="text-base font-semibold text-[#0F172A]">
              {country}
            </p>

            <span className="mt-1 inline-block rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
              {visaType}
            </span>

            <p className="mt-2 flex items-center gap-1 text-sm text-gray-600">
              <Image src="/icons/star.svg" alt="" width={14} height={14} />
              {rating} rating
            </p>
          </div>
        </div>

        {/* ================= CENTER ================= */}
        <div className="flex flex-1 flex-col">
          <p className="text-sm text-[#364153]">
            {description}
          </p>

          {/* Info row */}
          <div className="mt-3 flex flex-wrap gap-6 text-sm text-[#4A5565]">
            <span className="flex items-center gap-2">
              <Image src="/icons/clock.svg" alt="" width={14} height={14} />
              {processingTime}
            </span>

            <span className="flex items-center gap-2">
              <Image src="/icons/globe.svg" alt="" width={14} height={14} />
              Valid: {validity}
            </span>

            <span className="flex items-center gap-2">
              <Image src="/icons/document.svg" alt="" width={14} height={14} />
              {documents} documents
            </span>
          </div>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="
                  flex items-center gap-1 rounded-full
                  bg-[#E6F6F5] px-3 py-1
                  text-xs font-medium text-[#0F766E]
                "
              >
                <Image
                  src="/icons/check-circle.svg"
                  alt=""
                  width={12}
                  height={12}
                />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="flex w-48 flex-col items-end justify-between">
          <div className="text-right">
            <p className="text-xs text-gray-500">
              Processing Fee
            </p>
            <p className="text-2xl font-semibold text-[#16A9A7]">
              {price}
            </p>
            <p className="text-xs text-gray-400">
              + Govt fees applicable
            </p>
          </div>

          <div className="mt-4 flex w-full flex-col gap-2">
            <button
              className="
                cursor-pointer rounded-lg bg-[#EF7D05]
                py-2 text-sm font-medium text-white
                hover:bg-[#e06f04] transition
                active:scale-95
              "
            >
              Apply Now
            </button>

            <button
              className="
                cursor-pointer rounded-lg border border-gray-200
                py-2 text-sm font-medium text-[#0F172A]
                hover:bg-gray-50 transition
              "
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
