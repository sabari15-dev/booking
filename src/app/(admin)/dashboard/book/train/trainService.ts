import { Train } from "./types";

export const MOCK_TRAINS: Train[] = [
  {
    id: "12301",
    name: "Rajdhani Express",
    number: "12301",
    type: "Rajdhani",
    from: "daw",
    to: "daw",
    departureTime: "2:30 PM",
    arrivalTime: "7:00 PM",
    duration: "4h 30m",
    runningDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    rating: 4.5,
    classes: [
      {
        classCode: "2A",
        price: 3000,
        availableSeats: 12,
        status: "AVL",
      },
    ],
  },
];

export function searchTrains(): Train[] {
  return MOCK_TRAINS;
}
