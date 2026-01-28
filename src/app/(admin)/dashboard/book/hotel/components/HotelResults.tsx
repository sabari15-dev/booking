import { mockHotels } from "../mockHotels";
import HotelCard from "./HotelCard";

export default function HotelResults() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Available Hotels
          </h3>
          <p className="text-sm text-gray-500">
            {mockHotels.length} hotels found
          </p>
        </div>

        <select className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm">
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {mockHotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
}
