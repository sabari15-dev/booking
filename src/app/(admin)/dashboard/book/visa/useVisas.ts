import { visas } from "./mockVisas";

export function useVisas() {
  return {
    visas,
    isLoading: false,
  };
}
