export type InsurancePlan = {
  id: string;
  provider: string;
  planName: string;
  rating: number;
  recommended?: boolean;
  coverageAmount: number;
  durationDays: number;
  premium: number;
  benefits: string[];
};
