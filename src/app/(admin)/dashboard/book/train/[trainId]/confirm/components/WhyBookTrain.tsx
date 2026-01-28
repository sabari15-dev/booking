"use client";

export default function WhyBookTrain() {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-4 shadow-sm">
      
      {/* HEADER */}
      <h3 className="text-lg font-semibold text-[#101828]">
        Why Book This Train?
      </h3>

      {/* LIST */}
      <div className="space-y-3">
        
        <Item text="Best price for this route" />
        <Item text="Convenient departure time" />
        <Item text="High customer rating" />

      </div>
    </div>
  );
}

/* ========================= */
/* ITEM ROW (REUSABLE)       */
/* ========================= */
function Item({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2">
      
      {/* CHECK ICON */}
      <div className="relative h-4 w-4">
        <svg
          viewBox="0 0 15 15"
          className="h-4 w-4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13.8659 6.0026C14.1703 7.4968 13.9533 9.05021 13.2511 10.4038C12.5488 11.7574 11.4038 12.8293 10.0069 13.4408C8.60994 14.0523 7.0456 14.1665 5.57472 13.7642C4.10384 13.3619 2.81531 12.4675 1.92404 11.2302C1.03276 9.99289 0.592601 8.48742 0.676963 6.96485C0.761324 5.44229 1.36511 3.99466 2.38762 2.86338C3.41014 1.7321 4.78957 0.985551 6.2959 0.748233C7.80222 0.510915 9.34438 0.797171 10.6652 1.55926"
            stroke="#16A9A7"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 7.5L5.5 10L12 4"
            stroke="#16A9A7"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* TEXT */}
      <p className="text-sm text-[#364153]">
        {text}
      </p>
    </div>
  );
}
