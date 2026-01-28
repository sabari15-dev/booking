type WhyBookItem = {
    label: string;
  };
  
  const WHY_BOOK: WhyBookItem[] = [
    { label: "Best price for this route" },
    { label: "Convenient check-in & check-out time" },
    { label: "High customer rating" },
  ];
  
  export default function WhyBookThisHotel() {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm w-full">
        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6">
          <h3 className="text-lg font-semibold text-[#101828]">
            Why Book This Hotel?
          </h3>
        </div>
  
        {/* LIST */}
        <div className="space-y-3">
          {WHY_BOOK.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <img
                src="/icons/circled-tick.svg"
                alt=""
                className="h-4 w-4 shrink-0"
              />
              <p className="text-sm text-[#364153]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  