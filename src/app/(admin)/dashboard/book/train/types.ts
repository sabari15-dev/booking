/* =========================
   SHARED ENUM TYPES
========================= */

export type TrainClassCode = "SL" | "3A" | "2A" | "1A" | "GEN";
export type SeatStatus = "AVL" | "RAC" | "WL";

/* =========================
   LISTING / CARD TYPES
========================= */

export interface TrainClassFare {
  classCode: TrainClassCode;
  price: number;
  availableSeats: number;
  status?: SeatStatus;
}

export interface TrainTag {
  label: string;
  variant: "green" | "blue" | "orange";
}

export interface Train {
  id: string;
  name: string;
  number: string;

  type: "Express" | "Superfast" | "Rajdhani" | "Shatabdi" | "Duronto";

  from: string;
  to: string;

  departureTime: string;
  arrivalTime: string;
  duration: string;

  runningDays: string[];

  tags?: TrainTag[];
  rating?: number;
  extras?: string[];

  classes: TrainClassFare[];
}

/* =========================
   DETAILS PAGE TYPES
========================= */

export interface BoardingStation {
  code: string;
  name: string;
  time: string;
}

export interface DroppingStation {
  code: string;
  name: string;
  time: string;
}

export interface TrainAmenity {
  id: string;
  label: string;
  available: boolean;
}

export interface FareBreakup {
  label: string;
  amount: number;
}

export interface TrainDetails extends Train {
  boardingStations: BoardingStation[];
  droppingStations: DroppingStation[];

  amenities: TrainAmenity[];

  importantInfo: string[];
  cancellationPolicy: string[];

  fareSummary: FareBreakup[];
  whyBook: string[];
}
