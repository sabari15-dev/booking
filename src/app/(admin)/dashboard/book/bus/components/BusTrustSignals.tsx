import { BusAmenity } from "../types";


export default function BusTrustSignals({ amenities, seats }: { amenities: BusAmenity[]; seats: number }) {
return (
<div className="mt-4 border-t pt-3 flex flex-wrap gap-3 text-xs text-gray-600">
{amenities.map(a => (
<span key={a.id}>{a.label}</span>
))}
{seats < 10 && (
<span className="rounded-full bg-red-100 px-2 py-0.5 text-red-600">
Only {seats} seats left
</span>
)}
</div>
);
}