"use client";

import React from "react";
import BookingTypeCard from "./BookingTypeCard";

const bookingTypes = [
  {
    id: "flight",
    title: "Flight",
    subtitle: "Book flight for employees",
    icon: <img src="/icons/flight.svg" className="w-6 h-6" />,
  },
  {
    id: "hotel",
    title: "Hotel",
    subtitle: "Book hotel for employees",
    icon: <img src="/icons/hotel.svg" className="w-6 h-6" />,
  },
  {
    id: "train",
    title: "Train",
    subtitle: "Book train for employees",
    icon: <img src="/icons/train.svg" className="w-6 h-6" />,
  },
    {
    id: "bus",
    title: "Bus",
    subtitle: "Book bus for employees",
    icon: <img src="/icons/bus.svg" className="w-6 h-6" />,
  },
  {
    id: "visa",
    title: "Visa",
    subtitle: "Book visa for employees",
    icon: <img src="/icons/visa.svg" className="w-6 h-6" />,
  },
  {
    id: "insurance",
    title: "Insurance",
    subtitle: "Book insurance for employees",
    icon: <img src="/icons/insurance.svg" className="w-6 h-6" />,
  },
];

export default function BookingGrid({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {bookingTypes.map((item) => (
        <BookingTypeCard
          key={item.id}
          icon={item.icon}
          title={item.title}
          subtitle={item.subtitle}
          selected={selected === item.id}
          onClick={() => onSelect(item.id)}
        />
      ))}
    </div>
  );
}
