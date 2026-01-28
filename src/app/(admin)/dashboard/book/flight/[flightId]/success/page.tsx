import { searchFlights } from "../../flightService";
import SuccessClient from "./SuccessClient";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const flights = await searchFlights();
  return flights.map((f) => ({ flightId: f.id }));
}

export default async function SuccessPage({
  params,
}: {
  params: Promise<{ flightId: string }>;
}) {
  // ✅ REQUIRED in Next 15/16 with static params
  const { flightId } = await params;

  const flights = await searchFlights();
  const flight = flights.find((f) => f.id === flightId);

  if (!flight) notFound();

  return <SuccessClient flight={flight} />;
}
