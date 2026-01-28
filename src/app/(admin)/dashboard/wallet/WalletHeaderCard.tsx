"use client";

export default function WalletHeaderCard({
  walletBalance,
  percentageChange,
}: {
  walletBalance: number;
  percentageChange: number;
}) {
  return (
    <div
      className="
        relative overflow-hidden rounded-2xl
        bg-[linear-gradient(180deg,#EF7D05_0%,#F59E0B_50%,#16A9A7_100%)]
        text-white
        shadow-[0_8px_28px_rgba(0,0,0,0.12)]
        h-[400px]
      "
    >
      {/* Decorative circles (Figma-style) */}
      <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-white/10" />
      <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-white/10" />

      {/* CONTENT */}
      <div className="relative z-10 flex h-full flex-col justify-between p-8">
        {/* TOP ROW */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/20 p-2 backdrop-blur">
              <img
                src="/icons/wallet-icon.svg"
                alt="Wallet"
                className="h-5 w-5"
              />
            </div>

            <div>
              <p className="text-sm font-semibold leading-tight">
                Corporate Wallet
              </p>
              <p className="text-xs opacity-80">Available Balance</p>
            </div>
          </div>

          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
            Active
          </span>
        </div>

        {/* MIDDLE */}
        <div>
          <p className="text-4xl font-bold leading-tight">
            ₹{walletBalance.toLocaleString()}
          </p>

          <div className="mt-1 flex items-center gap-2 text-xs font-medium opacity-90">
            <img
              src="/icons/trending-icon.svg"
              className="h-4 w-4"
              alt="Trend"
            />
            +{percentageChange}% from last month
          </div>
        </div>

        {/* BUTTON ROW — PERFECTLY ALIGNED */}
        <div className="flex gap-4">
          <button
            className="
              h-10 px-6
              rounded-lg
              bg-white
              text-sm font-semibold text-[#EF7D05]
              hover:bg-gray-50
              transition
            "
          >
            + Add Money
          </button>

          <button
            className="
              h-10 px-6
              rounded-lg
              bg-white/20
              text-sm font-semibold text-white
              backdrop-blur
              hover:bg-white/30
              transition
            "
          >
            Download Statement
          </button>
        </div>
      </div>
    </div>
  );
}
