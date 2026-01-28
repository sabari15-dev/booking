"use client";

import { useEffect, useState } from "react";
import { Flight } from "./types";
import { searchFlights } from "./flightService";

export function useFlights() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    searchFlights().then((data) => {
      setFlights(data);
      setLoading(false);
    });
  }, []);

  return { flights, loading };
}
