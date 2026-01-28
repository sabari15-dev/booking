import { Flight } from "./types";

export const flights: Flight[] = [
  {
    id: "SG456",
    airline: "SpiceJet",
    airlineCode: "SG 456",
    segments: [
      {
        from: "BOM",
        to: "DEL",
        departureTime: "4:45 PM",
        arrivalTime: "7:05 PM",
        duration: "2h 20m",
      },
    ],
    stops: 0,
    price: 5800,
    currency: "INR",
    fareType: "Economy",
    rating: 4.2,
    seatsLeft: 8,
    tags: ["budget"],
    baggage: {
      cabin: "7kg",
      checkIn: "15kg",
    },
    amenities: {
      meals: true,
      wifi: false,
      power: true,
    },
  },
];
