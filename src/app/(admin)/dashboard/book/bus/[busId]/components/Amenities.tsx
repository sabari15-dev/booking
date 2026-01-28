import { BusAmenity } from "../../types";


export default function Amenities({ amenities }: { amenities: BusAmenity[] }) {
return (
<div className="rounded-2xl bg-white p-6 shadow-sm">
<h3 className="font-semibold mb-4">Amenities & Services</h3>
<div className="flex flex-wrap gap-2">
{amenities.map((a) => (
<span key={a.id} className="rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-600">
{a.label}
</span>
))}
</div>
</div>
);
}