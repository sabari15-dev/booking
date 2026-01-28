import { Flight } from "./types";

export async function searchFlights(): Promise<Flight[]> {
  return [
    {
      id: "FL-001",
      airline: "SpiceJet",
      airlineCode: "SG 456",
      stops: 0,
      price: 5800,
      currency: "INR",
      fareType: "Economy",
      rating: 4.0,
      seatsLeft: 5,
      tags: ["budget"],
      segments: [
        {
          from: "BOM",
          to: "DEL",
          departureTime: "4:45 PM",
          arrivalTime: "7:05 PM",
          duration: "2h 20m",
        },
      ],

      // ✅ REQUIRED FOR BAGGAGE CARD
      baggage: {
        cabin: "7kg",
        checkIn: "15kg",
      },

      // ✅ REQUIRED FOR AMENITIES CARD
      amenities: {
        meals: true,
        wifi: false,
        power: true,
      },
    },

    {
      id: "FL-002",
      airline: "IndiGo",
      airlineCode: "6E 345",
      stops: 0,
      price: 6500,
      currency: "INR",
      fareType: "Economy",
      rating: 4.2,
      seatsLeft: 4,
      tags: ["fastest"],
      segments: [
        {
          from: "BOM",
          to: "DEL",
          departureTime: "2:15 PM",
          arrivalTime: "4:30 PM",
          duration: "2h 15m",
        },
      ],
      baggage: {
        cabin: "7kg",
        checkIn: "15kg",
      },
      amenities: {
        meals: false,
        wifi: false,
        power: false,
      },
    },

    {
      id: "FL-003",
      airline: "Air India",
      airlineCode: "AI 234",
      stops: 0,
      price: 8500,
      currency: "INR",
      fareType: "Economy",
      rating: 4.5,
      seatsLeft: 9,
      tags: ["budget"],
      segments: [
        {
          from: "BOM",
          to: "DEL",
          departureTime: "10:30 AM",
          arrivalTime: "12:45 PM",
          duration: "2h 15m",
        },
      ],
      baggage: {
        cabin: "8kg",
        checkIn: "20kg",
      },
      amenities: {
        meals: true,
        wifi: true,
        power: true,
      },
    },

    {
      id: "FL-004",
      airline: "Vistara",
      airlineCode: "UK 891",
      stops: 0,
      price: 12000,
      currency: "INR",
      fareType: "Business",
      rating: 4.8,
      seatsLeft: 5,
      tags: ["fastest"],
      segments: [
        {
          from: "BOM",
          to: "DEL",
          departureTime: "6:00 AM",
          arrivalTime: "8:20 AM",
          duration: "2h 20m",
        },
      ],
      baggage: {
        cabin: "10kg",
        checkIn: "30kg",
      },
      amenities: {
        meals: true,
        wifi: true,
        power: true,
      },
    },
  ];
}
