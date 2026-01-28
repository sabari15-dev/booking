/* =========================
   SHARED / LIST TYPES
   Used by:
   - Bus list page
   - Confirm page
   - Success page
   ========================= */

   export type BusHighlight = "budget" | "best" | "fastest" | "premium";

   export interface BusAmenity {
     id: string;
     label: string;
     icon?: string; // optional icon path (ex: /icons/ac.svg)
   }
   
   export interface Bus {
     id: string;
   
     /* Operator & type */
     operator: string;
     busType: string;
     seatType?: string; // ✅ needed for success/confirm UI
   
     /* Route */
     from: string;
     to: string;
     departureTime: string;
     arrivalTime: string;
     duration: string;
   
     /* Availability & pricing */
     seatsAvailable: number;
     price: number;
     rating?: number;
   
     /* Extras */
     amenities: BusAmenity[];
     highlight?: BusHighlight;
   }
   
   /* =========================
      DETAILS-ONLY TYPES
      Used ONLY by:
      /bus/[busId] details page
      ========================= */
   
   export interface BoardingPoint {
     id: string;
     name: string;
     time: string;
     note?: string;
   }
   
   export interface DroppingPoint {
     id: string;
     name: string;
     time: string;
   }
   
   export interface BusDetails {
     busId: Bus["id"]; // 🔒 guarantees correct linking
     boardingPoints: BoardingPoint[];
     droppingPoints: DroppingPoint[];
     importantInfo: string[];
     cancellationPolicy: string[];
   }
   