import type { TrainDetails } from "../types";

export const mockTrainDetails: Record<string, TrainDetails> = {
  /* =========================
     12137 — Punjab Mail
  ========================= */
  "12137": {
    id: "12137",
    name: "Punjab Mail",
    number: "12137",
    type: "Express",

    from: "CSTM",
    to: "NDLS",

    departureTime: "7:40 PM",
    arrivalTime: "6:10 PM",
    duration: "22h 30m",
    runningDays: ["Daily"],

    tags: [{ label: "Budget Friendly", variant: "green" }],

    rating: 4.1,
    extras: ["Fan"],

    classes: [
      { classCode: "2A", price: 1210, availableSeats: 18, status: "AVL" },
      { classCode: "3A", price: 855, availableSeats: 64, status: "AVL" },
      { classCode: "SL", price: 800, availableSeats: 120, status: "AVL" },
      { classCode: "GEN", price: 450, availableSeats: 200, status: "AVL" },
    ],

    boardingStations: [
      { code: "CSTM", name: "Mumbai CST", time: "7:40 PM" },
    ],
    droppingStations: [
      { code: "NDLS", name: "New Delhi", time: "6:10 PM" },
    ],

    amenities: [
      { id: "meals", label: "Meal Included", available: true },
      { id: "pantry", label: "Pantry Car", available: true },
      { id: "charging", label: "Charging Points", available: true },
      { id: "lights", label: "Reading Lights", available: true },
    ],

    importantInfo: [
      "Arrive at the station at least 30 minutes before departure",
      "Chart preparation done 4 hours before departure",
      "Valid ID proof is mandatory",
    ],

    cancellationPolicy: [
      "More than 48 hours: 20% charges",
      "48–12 hours: 50% charges",
      "12–4 hours: 75% charges",
      "Less than 4 hours: No refund",
    ],

    fareSummary: [
      { label: "Base Fare", amount: 800 },
      { label: "GST (5%)", amount: 40 },
      { label: "Service Charge", amount: 20 },
    ],

    whyBook: [
      "Affordable long-distance travel",
      "Daily service",
      "Reliable schedule",
    ],
  },

  /* =========================
     12009 — Flying Ranee
  ========================= */
  "12009": {
    id: "12009",
    name: "Flying Ranee",
    number: "12009",
    type: "Superfast",

    from: "MMCT",
    to: "NDLS",

    departureTime: "9:05 AM",
    arrivalTime: "5:50 AM",
    duration: "20h 45m",
    runningDays: ["Daily"],

    tags: [{ label: "Daily Service", variant: "green" }],

    rating: 4.2,
    extras: ["AC", "Bedding"],

    classes: [
      { classCode: "1A", price: 3650, availableSeats: 5, status: "AVL" },
      { classCode: "2A", price: 2215, availableSeats: 8, status: "RAC" },
      { classCode: "3A", price: 1615, availableSeats: 15, status: "RAC" },
      { classCode: "SL", price: 720, availableSeats: 95, status: "AVL" },
    ],

    boardingStations: [
      { code: "MMCT", name: "Mumbai Central", time: "9:05 AM" },
    ],
    droppingStations: [
      { code: "NDLS", name: "New Delhi", time: "5:50 AM" },
    ],

    amenities: [
      { id: "ac", label: "Air Conditioned", available: true },
      { id: "charging", label: "Charging Points", available: true },
    ],

    importantInfo: [
      "Superfast surcharge applicable",
      "Reserved seating available",
    ],

    cancellationPolicy: [
      "48+ hours: 20% deduction",
      "24–12 hours: 50% deduction",
    ],

    fareSummary: [
      { label: "Base Fare", amount: 720 },
      { label: "Superfast Charge", amount: 45 },
    ],

    whyBook: [
      "Daily connectivity",
      "Comfortable AC coaches",
    ],
  },

  /* =========================
     12953 — August Kranti Rajdhani
  ========================= */
  "12953": {
    id: "12953",
    name: "August Kranti Rajdhani",
    number: "12953",
    type: "Rajdhani",

    from: "MMCT",
    to: "NZM",

    departureTime: "5:05 PM",
    arrivalTime: "9:10 AM",
    duration: "16h 5m",
    runningDays: ["Daily"],

    tags: [
      { label: "Superfast", variant: "blue" },
      { label: "Premium", variant: "orange" },
    ],

    rating: 4.3,
    extras: ["AC", "Meals", "Bedding"],

    classes: [
      { classCode: "1A", price: 3900, availableSeats: 8, status: "AVL" },
      { classCode: "2A", price: 2350, availableSeats: 15, status: "RAC" },
      { classCode: "3A", price: 1980, availableSeats: 32, status: "AVL" },
    ],

    boardingStations: [
      { code: "MMCT", name: "Mumbai Central", time: "5:05 PM" },
    ],
    droppingStations: [
      { code: "NZM", name: "Hazrat Nizamuddin", time: "9:10 AM" },
    ],

    amenities: [
      { id: "meals", label: "Meals Included", available: true },
      { id: "bedding", label: "Bedding Included", available: true },
    ],

    importantInfo: [
      "Meals included in fare",
      "Only reserved passengers allowed",
    ],

    cancellationPolicy: [
      "48+ hrs: 25% charges",
      "24–12 hrs: 50% charges",
    ],

    fareSummary: [
      { label: "Base Fare", amount: 1980 },
      { label: "Rajdhani Charge", amount: 120 },
    ],

    whyBook: [
      "Fastest Rajdhani service",
      "Premium onboard facilities",
    ],
  },

  /* =========================
     12263 — Duronto Express
  ========================= */
  "12263": {
    id: "12263",
    name: "Duronto Express",
    number: "12263",
    type: "Duronto",

    from: "LTT",
    to: "NDLS",

    departureTime: "11:35 PM",
    arrivalTime: "3:40 PM",
    duration: "16h 5m",
    runningDays: ["Tue", "Thu", "Sat"],

    tags: [{ label: "Premium", variant: "orange" }],

    rating: 4.4,
    extras: ["AC", "Meals"],

    classes: [
      { classCode: "1A", price: 4200, availableSeats: 2, status: "WL" },
      { classCode: "2A", price: 3200, availableSeats: 5, status: "WL" },
      { classCode: "3A", price: 2600, availableSeats: 12, status: "WL" },
    ],

    boardingStations: [
      { code: "LTT", name: "Lokmanya Tilak Terminus", time: "11:35 PM" },
    ],
    droppingStations: [
      { code: "NDLS", name: "New Delhi", time: "3:40 PM" },
    ],

    amenities: [
      { id: "meals", label: "Meals Included", available: true },
    ],

    importantInfo: [
      "Limited stops",
      "High demand train",
    ],

    cancellationPolicy: [
      "Strict cancellation rules apply",
    ],

    fareSummary: [
      { label: "Base Fare", amount: 2600 },
    ],

    whyBook: [
      "Fast Duronto service",
      "Minimal halts",
    ],
  },

  /* =========================
     12423 — Rajdhani Express
  ========================= */
  "12423": {
    id: "12423",
    name: "Rajdhani Express",
    number: "12423",
    type: "Rajdhani",

    from: "CSTM",
    to: "NDLS",

    departureTime: "4:00 PM",
    arrivalTime: "8:35 AM",
    duration: "16h 35m",
    runningDays: ["Mon", "Wed", "Fri"],

    tags: [
      { label: "Fastest", variant: "green" },
      { label: "Premium", variant: "orange" },
    ],

    rating: 4.5,
    extras: ["AC", "Meals", "Bedding"],

    classes: [
      { classCode: "1A", price: 4500, availableSeats: 3, status: "AVL" },
      { classCode: "2A", price: 2900, availableSeats: 10, status: "AVL" },
      { classCode: "3A", price: 2400, availableSeats: 20, status: "AVL" },
    ],

    boardingStations: [
      { code: "CSTM", name: "Mumbai CST", time: "4:00 PM" },
    ],
    droppingStations: [
      { code: "NDLS", name: "New Delhi", time: "8:35 AM" },
    ],

    amenities: [
      { id: "meals", label: "Meals Included", available: true },
      { id: "bedding", label: "Bedding Included", available: true },
    ],

    importantInfo: [
      "Premium Rajdhani service",
    ],

    cancellationPolicy: [
      "48+ hrs: 25% charges",
    ],

    fareSummary: [
      { label: "Base Fare", amount: 2400 },
    ],

    whyBook: [
      "Fastest route",
      "Luxury travel",
    ],
  },
};
