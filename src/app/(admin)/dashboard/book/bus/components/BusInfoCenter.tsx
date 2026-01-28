import { Bus } from "../types";


export default function BusInfoCenter({ bus }: { bus: Bus }) {
return (
<div className="flex justify-between text-sm">
<div>
<p className="font-semibold">{bus.departureTime}</p>
<p className="text-xs text-gray-500">{bus.from}</p>
</div>


<div className="text-center text-xs text-gray-500">
<p>{bus.duration}</p>
</div>


<div>
<p className="font-semibold">{bus.arrivalTime}</p>
<p className="text-xs text-gray-500">{bus.to}</p>
</div>
</div>
);
}