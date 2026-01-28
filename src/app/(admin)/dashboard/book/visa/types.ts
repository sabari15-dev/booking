export interface VisaService {
  id: string;

  country: string;
  visaType: string;
  rating: number;

  processingTime: string;
  validity: string;
  stayDuration: string;
  entryType: string;

  price: number;
  priceNote?: string;

  highlights?: string[]; // Popular, Fast Processing, etc
  trustSignals?: string[];

  urgency?: string[]; // Limited slots, Urgent processing
}
