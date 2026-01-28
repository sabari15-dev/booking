export type HotelTag =
  | "budget-friendly"
  | "best-value"
  | "recommended"
  | "top-rated";

export interface Hotel {
  id: string;
  name: string;
  location: string;
  address?: string;

  rating: number;
  reviews: number;

  pricePerNight: number;
  originalPrice?: number;
  currency: string;

  tags?: HotelTag[];
  amenities: string[];

  roomType: string;
  roomsLeft?: number;

  distanceFromCenter?: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
}

export interface Guest {
  name: string;
  age?: number;
}

export interface HotelBooking {
  hotel: Hotel;

  checkInDate: string;
  checkOutDate: string;
  checkInTime: string;
  checkOutTime: string;

  rooms: number;
  nights: number;

  employees: Employee[];
  guests: Guest[];

  totalFare: number;
  taxes: number;

  bookingId?: string;
}
