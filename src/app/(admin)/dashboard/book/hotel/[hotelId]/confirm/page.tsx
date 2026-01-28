import { notFound } from "next/navigation";
import { mockHotels } from "../../mockHotels";
import { HotelBooking } from "../../types";
import HotelConfirmClient from "./HotelConfirmClient";

export function generateStaticParams() {
  return mockHotels.map(h => ({
    hotelId: h.id,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ hotelId: string }>;
}) {
  const { hotelId } = await params;

  if (!hotelId) {
    notFound();
  }

  const hotel = mockHotels.find(h => h.id === hotelId);

  if (!hotel) {
    notFound();
  }

  const booking: HotelBooking = {
    hotel,
    checkInDate: "Nov 5th, 2025",
    checkOutDate: "Nov 7th, 2025",
    checkInTime: "After 2:00 PM",
    checkOutTime: "Before 11:00 AM",
    rooms: 1,
    nights: 2,
    employees: [],
    guests: [],
    totalFare: hotel.pricePerNight * 2,
    taxes: 0,
  };

  return <HotelConfirmClient booking={booking} />;
}
