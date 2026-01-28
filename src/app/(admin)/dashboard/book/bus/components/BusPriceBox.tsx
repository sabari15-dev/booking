export default function BusPriceBox({ price, rating }: { price: number; rating?: number }) {
return (
<div className="text-right">
<p className="text-lg font-bold text-orange-600">₹{price}</p>
<p className="text-xs text-gray-500">per seat</p>
{rating && <p className="mt-1 text-xs">⭐ {rating}</p>}


<div className="mt-3 flex gap-2 justify-end">
<button className="rounded-lg border px-3 py-1 text-xs">View Details</button>
<button className="rounded-lg bg-orange-500 px-3 py-1 text-xs text-white">Book Now</button>
</div>
</div>
);
}