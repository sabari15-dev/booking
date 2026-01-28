import type { Train } from "../types";

export const mockTrains: Train[] = [
  {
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

    tags: [
      { label: "Budget Friendly", variant: "green" },
      { label: "Mail/Express", variant: "blue" },
    ],

    rating: 4.1,
    extras: ["Fan"],

    classes: [
      { classCode: "2A", price: 1210, availableSeats: 18, status: "AVL" },
      { classCode: "3A", price: 855, availableSeats: 64, status: "AVL" },
      { classCode: "SL", price: 800, availableSeats: 120, status: "AVL" },
      { classCode: "GEN", price: 450, availableSeats: 200, status: "AVL" },
    ],
  },

  {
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
  },

  {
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
      { label: "Daily Service", variant: "green" },
      { label: "Superfast", variant: "blue" },
    ],

    rating: 4.3,
    extras: ["AC", "Meals", "Bedding"],

    classes: [
      { classCode: "1A", price: 3900, availableSeats: 8, status: "AVL" },
      { classCode: "2A", price: 2350, availableSeats: 15, status: "RAC" },
      { classCode: "3A", price: 1980, availableSeats: 32, status: "AVL" },
      { classCode: "SL", price: 750, availableSeats: 45, status: "WL" },
    ],
  },

  {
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

    tags: [
      { label: "Premium", variant: "orange" },
      { label: "Duronto", variant: "blue" },
    ],

    rating: 4.4,
    extras: ["AC", "Meals"],

    classes: [
      { classCode: "1A", price: 4200, availableSeats: 2, status: "WL" },
      { classCode: "2A", price: 3200, availableSeats: 5, status: "WL" },
      { classCode: "3A", price: 2600, availableSeats: 12, status: "WL" },
    ],
  },

  {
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
      { label: "Premium", variant: "orange" },
      { label: "Fastest", variant: "green" },
    ],

    rating: 4.5,
    extras: ["AC", "Meals", "Bedding"],

    classes: [
      { classCode: "1A", price: 4500, availableSeats: 3, status: "AVL" },
      { classCode: "2A", price: 2900, availableSeats: 10, status: "AVL" },
      { classCode: "3A", price: 2400, availableSeats: 20, status: "AVL" },
    ],
  },
];
