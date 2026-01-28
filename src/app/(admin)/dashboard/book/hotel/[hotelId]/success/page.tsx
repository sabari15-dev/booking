import { notFound } from "next/navigation";
import HotelSuccessClient from "./HotelSuccessClient";
import { mockHotels } from "../../mockHotels";

/* ✅ REQUIRED FOR output: export */
export function generateStaticParams() {
  return mockHotels.map((hotel) => ({
    hotelId: hotel.id,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ hotelId: string }>;
}) {
  const { hotelId } = await params;

  const hotel = mockHotels.find((h) => h.id === hotelId);
  if (!hotel) notFound();

  return <HotelSuccessClient />;
}
