import { mockTrains } from "./data/mockTrains";
import TrainCard from "./components/TrainCard";
import TrainFilters from "./components/TrainFilters";

export default function TrainBookingPage() {
  return (
    <div className="grid grid-cols-[280px_1fr] gap-6">
      <TrainFilters />

      <section className="space-y-4">
        {mockTrains.map((train) => (
          <TrainCard key={train.id} train={train} />
        ))}
      </section>
    </div>
  );
}
