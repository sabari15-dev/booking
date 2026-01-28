export interface FlightSegment {
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
}

export type FlightTag = "budget" | "fastest";

export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  segments: FlightSegment[];
  stops: number;
  price: number;
  currency: string;
  fareType: "Economy" | "Business";

  rating: number;
  seatsLeft: number;
  tags?: FlightTag[];

  baggage?: {
    cabin: string;
    checkIn: string;
  };

  amenities?: {
    meals: boolean;
    wifi: boolean;
    power: boolean;
  };
}
