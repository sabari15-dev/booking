import { searchFlights } from "../flightService";
import FlightDetailsClient from "./FlightDetailsClient";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const flights = await searchFlights();

  return flights.map((flight) => ({
    flightId: flight.id,
  }));
}

export default async function FlightDetailsPage({
  params,
}: {
  params: Promise<{ flightId: string }>;
}) {
  // 🔑 IMPORTANT: unwrap params
  const { flightId } = await params;

  const flights = await searchFlights();
  const flight = flights.find((f) => f.id === flightId);

  if (!flight) notFound();

  return <FlightDetailsClient flight={flight} />;
}
