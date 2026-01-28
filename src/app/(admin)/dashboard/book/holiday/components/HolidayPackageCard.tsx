"use client";

import Image from "next/image";

export type HolidayPackage = {
  id: number;
  title: string;
  location: string;
  duration: string;
  rating: number;
  reviews: number;
  oldPrice?: number;
  price: number;
  saveText?: string;
  inclusions: string[];
  tags: string[];
};

export default function HolidayPackageCard({
  pkg,
}: {
  pkg: HolidayPackage;
}) {
  return (
    <div className="flex overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-md">
      {/* LEFT IMAGE */}
      <div className="flex w-[220px] items-center justify-center bg-linear-to-br from-[#FFF3E8] to-[#EAF7F6]">
        <Image
          src="/icons/package-container.svg"
          alt="Package"
          width={64}
          height={64}
          style={{ width: "auto", height: "auto" }}
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex flex-1 justify-between p-6">
        {/* LEFT */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900">
            {pkg.title}
          </h3>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <span>{pkg.location}</span>
            <span>{pkg.duration}</span>
            <span>
              ⭐ {pkg.rating} ({pkg.reviews} reviews)
            </span>
          </div>

          <p className="text-sm font-medium text-slate-800">
            Package Inclusions:
          </p>

          <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
            {pkg.inclusions.slice(0, 4).map((i) => (
              <span key={i}>• {i}</span>
            ))}
          </div>

          {pkg.inclusions.length > 4 && (
            <p className="text-sm text-[#EF7D05] cursor-pointer hover:underline">
              +{pkg.inclusions.length - 4} more inclusions
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            {pkg.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex min-w-[180px] flex-col items-end justify-between">
          <div className="text-right">
            {pkg.oldPrice && (
              <p className="text-sm line-through text-slate-400">
                ₹{pkg.oldPrice.toLocaleString("en-IN")}
              </p>
            )}

            <p className="text-2xl font-semibold text-teal-600">
              ₹{pkg.price.toLocaleString("en-IN")}
            </p>

            <p className="text-xs text-slate-500">Per Person</p>

            {pkg.saveText && (
              <span className="mt-1 inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                {pkg.saveText}
              </span>
            )}
          </div>

          <div className="space-y-2 w-full">
            <button className="w-full cursor-pointer rounded-lg bg-[#EF7D05] px-4 py-2 text-sm text-white transition hover:bg-[#e06f00] hover:shadow active:scale-95">
              Book Package
            </button>

            <button className="w-full cursor-pointer rounded-lg border px-4 py-2 text-sm transition hover:bg-slate-50 active:scale-95">
              View Itinerary
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
