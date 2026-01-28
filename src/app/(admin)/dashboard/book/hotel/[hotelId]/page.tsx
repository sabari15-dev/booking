import { mockHotels } from "../mockHotels";
import HotelDetailsClient from "./HotelDetailsClient";

export function generateStaticParams() {
  return mockHotels.map((hotel) => ({
    hotelId: hotel.id,
  }));
}

export default async function HotelDetailsPage({
  params,
}: {
  params: Promise<{ hotelId: string }>;
}) {
  const { hotelId } = await params;

  const hotel = mockHotels.find((h) => h.id === hotelId);

  if (!hotel) {
    return (
      <div className="py-10 text-center text-gray-500">
        Hotel not found
      </div>
    );
  }

  return <HotelDetailsClient hotel={hotel} />;
}
