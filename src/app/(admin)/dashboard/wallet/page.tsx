"use client";

import { useState } from "react";

import WalletHeaderCard from "./WalletHeaderCard";
import WalletStatsCard from "./WalletStatsCard";
import WalletFilters from "./walletFilters";
import WalletTable from "./walletTable";

import {
  walletBalance,
  percentageChange,
  totalCredits,
  totalDebits,
  transactions,
  transactionTypes,
  dateRanges,
  categories,
} from "./walletData";

export default function WalletPage() {
  const [selectedTransactionType, setSelectedTransactionType] = useState("all");
  const [selectedDateRange, setSelectedDateRange] = useState("30");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="space-y-6">
      {/* PAGE TITLE */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 pt-6">Wallet</h1>
        <p className="text-sm text-gray-600">
          Manage your corporate wallet and view transaction history
        </p>
      </div>

      {/* HEADER + STATS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        <div className="lg:col-span-2">
          <WalletHeaderCard
            walletBalance={walletBalance}
            percentageChange={percentageChange}
          />
        </div>

        <div className="flex flex-col gap-4">
          <WalletStatsCard
            label="Total Credits"
            amount={totalCredits}
            color="green"
            icon="credit-icon"
          />
          <WalletStatsCard
            label="Total Debits"
            amount={totalDebits}
            color="orange"
            icon="debit-icon"
          />
        </div>
      </div>

      {/* FILTERS + TABLE */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <WalletFilters
          selectedTransactionType={selectedTransactionType}
          setSelectedTransactionType={setSelectedTransactionType}
          selectedDateRange={selectedDateRange}
          setSelectedDateRange={setSelectedDateRange}
          selectedCategories={selectedCategories}
          toggleCategory={toggleCategory}
          transactionTypes={transactionTypes}
          dateRanges={dateRanges}
          categories={categories}
        />

        <div className="lg:col-span-3">
          <WalletTable transactions={transactions} />
        </div>
      </div>
    </div>
  );
}
