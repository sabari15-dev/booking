import { mockBuses } from "./mockBuses";
import { Bus } from "./types";

export function useBuses() {
  const buses: Bus[] = mockBuses;

  return {
    buses,
    isLoading: false, // later: API loading
  };
}
