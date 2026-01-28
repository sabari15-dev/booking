import { Hotel } from "./types";

export const mockHotels: Hotel[] = [
  {
    id: "treebo-trend-karol-bagh",
    name: "Treebo Trend",
    location: "Karol Bagh, Delhi",
    rating: 3.5,
    reviews: 345,
    pricePerNight: 3000,
    originalPrice: 5000,
    currency: "₹",
    tags: ["budget-friendly"],
    amenities: ["WiFi", "Breakfast"],
    roomType: "Economy Room",
    roomsLeft: 5,
  },
  {
    id: "radisson-blu-dwarka",
    name: "Radisson Blu",
    location: "Dwarka, Delhi",
    rating: 4.5,
    reviews: 723,
    pricePerNight: 8000,
    originalPrice: 10000,
    currency: "₹",
    tags: ["best-value"],
    amenities: ["WiFi", "Pool", "Gym", "Restaurant"],
    roomType: "Business Class Room",
    roomsLeft: 4,
  },
];
