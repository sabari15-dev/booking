import { Train } from "./types";

export const mockTrains: Train[] = [
  {
    id: "train-101",
    name: "Chennai Express",
    number: "12601",
    type: "Express",

    from: "Chennai",
    to: "Bangalore",

    departureTime: "06:00",
    arrivalTime: "10:30",
    duration: "4h 30m",

    runningDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],

    classes: [
      {
        classCode: "SL",
        price: 850,
        availableSeats: 42,
        status: "AVL",
      },
    ],
  },
  {
    id: "train-102",
    name: "Shatabdi Express",
    number: "12007",
    type: "Shatabdi",

    from: "Chennai",
    to: "Coimbatore",

    departureTime: "07:15",
    arrivalTime: "13:00",
    duration: "5h 45m",

    runningDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],

    classes: [
      {
        classCode: "2A",
        price: 1250,
        availableSeats: 18,
        status: "AVL",
      },
    ],
  },
];
