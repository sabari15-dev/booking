import { BusDetails } from "./types";

export const mockBusDetails: BusDetails[] = [
  {
    busId: "vrl-001",

    boardingPoints: [
      {
        id: "b1",
        name: "Mumbai Bus Stand - Main Gate",
        note: "Near City Center",
        time: "11:00 PM",
      },
      {
        id: "b2",
        name: "Mumbai Mall Road",
        note: "Opposite Shopping Mall",
        time: "8:30 PM",
      },
      {
        id: "b3",
        name: "Mumbai Highway Plaza",
        note: "Highway Entry",
        time: "9:00 PM",
      },
    ],

    droppingPoints: [
      {
        id: "d1",
        name: "Pune Bus Depot",
        time: "4:30 AM",
      },
      {
        id: "d2",
        name: "Pune Station Road",
        time: "3:00 AM",
      },
    ],

    importantInfo: [
      "Report at boarding point at least 15 minutes before departure",
      "Carry a valid government-issued photo ID",
      "Live bus tracking link will be shared via SMS",
      "No alcohol or smoking allowed inside the bus",
    ],

    cancellationPolicy: [
      "More than 24 hours before departure: Full refund (₹50 deduction)",
      "6–24 hours before departure: 50% refund",
      "Less than 6 hours before departure: No refund",
    ],
  },

  {
    busId: "red-002",

    boardingPoints: [
      {
        id: "b1",
        name: "Dadar Bus Stop",
        note: "Near Signal",
        time: "6:00 AM",
      },
      {
        id: "b2",
        name: "Kalyan Highway Stop",
        note: "Service Road Pickup",
        time: "6:45 AM",
      },
    ],

    droppingPoints: [
      {
        id: "d1",
        name: "Pune Wakad",
        time: "9:30 AM",
      },
      {
        id: "d2",
        name: "Pune Station",
        time: "10:00 AM",
      },
    ],

    importantInfo: [
      "Non-AC seater bus",
      "Limited luggage space available",
      "SMS confirmation mandatory",
    ],

    cancellationPolicy: [
      "More than 12 hours before departure: 70% refund",
      "Less than 12 hours before departure: No refund",
    ],
  },

  {
    busId: "neeta-003",

    boardingPoints: [
      {
        id: "b1",
        name: "Borivali West",
        note: "Near Metro Station",
        time: "10:30 PM",
      },
      {
        id: "b2",
        name: "Mulund Check Naka",
        note: "Highway Pickup",
        time: "11:15 PM",
      },
    ],

    droppingPoints: [
      {
        id: "d1",
        name: "Pune Hinjewadi",
        time: "3:45 AM",
      },
      {
        id: "d2",
        name: "Pune Bus Stand",
        time: "4:15 AM",
      },
    ],

    importantInfo: [
      "Semi-sleeper AC coach",
      "Blanket available on request",
      "Mobile charging points at every seat",
    ],

    cancellationPolicy: [
      "24 hours before departure: Full refund",
      "12–24 hours before departure: 60% refund",
      "Below 12 hours: No refund",
    ],
  },
];
