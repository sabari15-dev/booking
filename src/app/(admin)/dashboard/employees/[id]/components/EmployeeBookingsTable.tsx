"use client";

import { useState } from "react";
import Image from "next/image";

export default function EmployeeBookingsTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const bookings = [
    {
      id: "BK001234",
      type: "Flight",
      icon: "/icons/flight.svg",
      details: "Mumbai to Delhi",
      time: "10:30 AM",
      travelDate: "Dec 15, 2025",
      amount: "₹8,500",
      status: "Confirmed",
      bookedOn: "Dec 1, 2025",
      approvedBy: "Admin",
    },
    {
      id: "BK001235",
      type: "Hotel",
      icon: "/icons/hotel.svg",
      details: "Taj Palace, Delhi",
      time: "2 Nights",
      travelDate: "Dec 15–17, 2025",
      amount: "₹12,000",
      status: "Confirmed",
      bookedOn: "Dec 1, 2025",
      approvedBy: "Admin",
    },
    {
      id: "BK001236",
      type: "Train",
      icon: "/icons/train.svg",
      details: "Bangalore to Chennai",
      time: "9:00 AM",
      travelDate: "Dec 20, 2025",
      amount: "₹1,200",
      status: "Pending Approval",
      bookedOn: "Dec 3, 2025",
      approvedBy: "-",
    },
    {
      id: "BK001237",
      type: "Bus",
      icon: "/icons/bus.svg",
      details: "Pune to Mumbai",
      time: "8:00 PM",
      travelDate: "Nov 28, 2025",
      amount: "₹650",
      status: "Completed",
      bookedOn: "Nov 20, 2025",
      approvedBy: "Admin",
    },
    {
      id: "BK001238",
      type: "Flight",
      icon: "/icons/flight.svg",
      details: "Delhi to Bangalore",
      time: "3:45 PM",
      travelDate: "Nov 15, 2025",
      amount: "₹9,200",
      status: "Cancelled",
      bookedOn: "Nov 5, 2025",
      approvedBy: "-",
    },
    {
      id: "BK001239",
      type: "Hotel",
      icon: "/icons/hotel.svg",
      details: "ITC Grand, Mumbai",
      time: "2 Nights",
      travelDate: "Nov 10–12, 2025",
      amount: "₹18,000",
      status: "Completed",
      bookedOn: "Oct 28, 2025",
      approvedBy: "Admin",
    },
  ];

  const filteredBookings = bookings
    .filter(
      (b) =>
        searchQuery === "" ||
        b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.details.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((b) => typeFilter === "All Types" || b.type === typeFilter)
    .filter(
      (b) => statusFilter === "All Status" || b.status === statusFilter
    );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
      {/* Header text */}
      <div className="mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
          Booking History
        </h2>
        <p className="text-sm text-gray-600">
          View all travel bookings made by this employee
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
        {/* Search */}
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search by booking ID or destination..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#EF7D05]"
          />
          <Image
            src="/icons/search.svg"
            alt="search"
            width={18}
            height={18}
            className="absolute left-3 sm:left-4 top-3 text-gray-400"
          />
        </div>

        {/* Type / Status / Export */}
        <div className="flex gap-3 sm:gap-4">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="flex-1 sm:flex-none px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#EF7D05]"
          >
            <option>All Types</option>
            <option>Flight</option>
            <option>Hotel</option>
            <option>Train</option>
            <option>Bus</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="flex-1 sm:flex-none px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#EF7D05]"
          >
            <option>All Status</option>
            <option>Confirmed</option>
            <option>Pending Approval</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>

          <button className="px-4 sm:px-6 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl text-sm font-medium hover:bg-gray-50 flex items-center gap-2 transition-colors">
            <Image
              src="/icons/export.svg"
              alt="export"
              width={16}
              height={16}
            />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-6 sm:mx-0">
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Booking ID
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Type
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Details
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Travel Date
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Amount
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Booked On
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Approved By
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {booking.id}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <Image
                          src={booking.icon}
                          alt={booking.type}
                          width={18}
                          height={18}
                          className="shrink-0"
                        />
                        <span className="text-sm text-gray-700">
                          {booking.type}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {booking.details}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {booking.time}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {booking.travelDate}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {booking.amount}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                          booking.status === "Confirmed"
                            ? "bg-teal-100 text-teal-700"
                            : booking.status === "Completed"
                            ? "bg-blue-100 text-blue-700"
                            : booking.status === "Pending Approval"
                            ? "bg-amber-100 text-amber-700"
                            : booking.status === "Cancelled"
                            ? "bg-gray-100 text-gray-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {booking.bookedOn}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {booking.approvedBy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {filteredBookings.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">
            No bookings found matching your filters.
          </p>
        </div>
      )}
    </div>
  );
}
