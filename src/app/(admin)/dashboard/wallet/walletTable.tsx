"use client";

import Credit from "./Credit";
import Debit from "./Debit";
import { useState } from "react";

export default function WalletTable({ transactions }: any) {
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((txn: any) =>
    txn.description.toLowerCase().includes(search.toLowerCase()) ||
    txn.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm animate-fadeIn">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900">Transaction History</h3>
        <p className="text-sm text-gray-600 mt-1">
          {filtered.length} transactions found
        </p>

        {/* Search Bar */}
        <div className="relative mt-4">
          <img
            src="/icons/search-icon.svg"
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50"
          />
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-4 text-left font-semibold text-gray-900">
                Transaction ID
              </th>
              <th className="px-6 py-4 text-left font-semibold text-gray-900">
                Type
              </th>
              <th className="px-6 py-4 text-left font-semibold text-gray-900">
                Description
              </th>
              <th className="px-6 py-4 text-left font-semibold text-gray-900">
                Date
              </th>
              <th className="px-6 py-4 text-right font-semibold text-gray-900">
                Amount
              </th>
              <th className="px-6 py-4 text-right font-semibold text-gray-900">
                Balance
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((txn: any) => (
              <tr
                key={txn.id}
                className="border-b border-gray-200 hover:bg-gray-50 transition-all"
              >
                {/* Transaction ID */}
                <td className="px-6 py-4 font-medium text-gray-900">{txn.id}</td>

                {/* Type with Icon Component */}
                <td className="px-6 py-4">
                  {txn.type === "credit" ? <Credit /> : <Debit />}
                </td>

                {/* Description */}
                <td className="px-6 py-4 text-gray-700">{txn.description}</td>

                {/* Date */}
                <td className="px-6 py-4 text-gray-600">{txn.date}</td>

                {/* Amount */}
                <td
                  className={`px-6 py-4 text-right font-medium ${
                    txn.type === "credit"
                      ? "text-green-600"
                      : "text-orange-600"
                  }`}
                >
                  {txn.amount}
                </td>

                {/* Balance */}
                <td className="px-6 py-4 text-right font-medium text-gray-900">
                  {txn.balance}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
